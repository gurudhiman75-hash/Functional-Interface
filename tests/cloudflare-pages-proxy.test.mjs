import assert from "node:assert/strict";
// Run provider-free admin guards as part of the existing production-build proxy suite.
import "./examtree-admin-noai-cutover.test.mjs";
import test from "node:test";
import { onRequest, configuredApiOrigin } from "../functions/api/[[path]].js";

function req(url, method = "GET", opts = {}) {
  return new Request(url, { method, ...opts });
}

test("API proxy rejects cross-site Origins and non-API routes", async () => {
  const blocked = await onRequest({ request: req("https://examtree-web.pages.dev/api/attempts", "POST", {
    headers: { Origin: "https://attacker.example" }, body: "{}",
  }) });
  assert.equal(blocked.status, 403);
  assert.equal((await onRequest({request: req("https://examtree-web.pages.dev/not-api")})).status, 404);
});

test("API proxy passes auth and body, strips forwarding headers, disables caching", async () => {
  const originalFetch = globalThis.fetch;
  let seen;
  globalThis.fetch = async (request) => {
    seen = request;
    return Response.json({ ok: true }, { status: 201, headers: { "Cache-Control": "public, max-age=600" } });
  };
  try {
    const response = await onRequest({
      request: req("https://examtree-web.pages.dev/api/admin/question-studio/runs?test=1", "POST", {
        headers: {
          Origin: "https://examtree-web.pages.dev",
          Authorization: "Bearer example-token",
          "Content-Type": "application/json",
          "X-Forwarded-Host": "evil.example",
        },
        body: JSON.stringify({ count: 3 }),
      }),
    });
    assert.equal(response.status, 201);
    assert.equal(response.headers.get("Cache-Control"), "private, no-store");
    assert.equal(seen.url, "https://examtree-new.onrender.com/api/admin/question-studio/runs?test=1");
    assert.equal(seen.headers.get("Authorization"), "Bearer example-token");
    assert.equal(seen.headers.get("Origin"), null);
    assert.equal(seen.headers.get("X-Forwarded-Host"), null);
    assert.deepEqual(await seen.json(), { count: 3 });
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("API proxy returns controlled errors when Render is unavailable", async () => {
  const old = globalThis.fetch;
  globalThis.fetch = async () => { throw new Error("cold start"); };
  try {
    const response = await onRequest({ request: req("https://examtree-web.pages.dev/api/exams") });
    assert.equal(response.status, 503);
    assert.equal((await response.json()).code, "API_UPSTREAM_UNAVAILABLE");
  } finally {
    globalThis.fetch = old;
  }
});

test("Cloudflare API proxy supports validated Cloud Run cutover without exposing an open proxy", async () => {
  assert.equal(configuredApiOrigin({}), "https://examtree-new.onrender.com");
  const cloudRun = "https://examtree-api-1083299267005.asia-south1.run.app";
  assert.equal(configuredApiOrigin({ EXAMTREE_API_UPSTREAM_ORIGIN: cloudRun }), cloudRun);
  for (const candidate of [
    "http://examtree-api-staging-1083299267005.asia-south1.run.app",
    "https://attacker.example",
    "https://examtree-api-staging-1083299267005.asia-south1.run.app",
    "https://examtree-api-1083299267005.asia-south1.run.app/evil",
    "https://examtree-new.onrender.com.evil.example",
  ]) {
    assert.throws(() => configuredApiOrigin({ EXAMTREE_API_UPSTREAM_ORIGIN: candidate }));
  }
  const old = globalThis.fetch;
  let observed;
  globalThis.fetch = async (request) => {
    observed = request;
    return new Response(null, {
      status: 302,
      headers: { Location: cloudRun + "/api/tests", "Cache-Control": "public, max-age=600" },
    });
  };
  try {
    const reply = await onRequest({
      request: req("https://functional-interface.pages.dev/api/tests", "GET"),
      env: { EXAMTREE_API_UPSTREAM_ORIGIN: cloudRun },
    });
    assert.equal(observed.url, cloudRun + "/api/tests");
    assert.equal(reply.headers.get("location"), "https://functional-interface.pages.dev/api/tests");
    assert.equal(reply.headers.get("cache-control"), "private, no-store");
    assert.equal(reply.status, 302);
  } finally { globalThis.fetch = old; }

  const rejected = await onRequest({
    request: req("https://functional-interface.pages.dev/api/exams"),
    env: { EXAMTREE_API_UPSTREAM_ORIGIN: "https://attacker.example" },
  });
  assert.equal(rejected.status, 503);
  assert.equal((await rejected.json()).code, "API_GATEWAY_MISCONFIGURED");
});

test("Cloud Run cutover retains Render endpoints for in-flight payment callbacks", async () => {
  const cloudRun = "https://examtree-api-1083299267005.asia-south1.run.app";
  const original = globalThis.fetch;
  const forwarded = [];
  globalThis.fetch = async (request) => {
    forwarded.push({ url: request.url, method: request.method });
    return Response.json({ ok: true });
  };
  try {
    const env = { EXAMTREE_API_UPSTREAM_ORIGIN: cloudRun };
    for (const [path, method] of [
      ["/api/billing/cashfree/webhook", "POST"],
      ["/api/billing/webhook", "POST"],
      ["/api/commerce/orders/aaa-bbb/reconcile", "POST"],
      ["/api/commerce/orders/aaa-bbb/confirm", "POST"],
      ["/api/admin/commerce/orders/reconciliation/health", "GET"],
      ["/api/admin/commerce/orders/a-refund-id/reconcile", "POST"],
      ["/api/admin/question-studio/review-page", "GET"],
      ["/api/admin/session", "GET"],
      ["/api/billing/razorpay/verify", "POST"],
      ["/api/packages/verify", "POST"],
    ]) {
      const response = await onRequest({
        request: req("https://examtree.in" + path, method, {
          headers: { "content-type": "application/json" },
          body: method === "GET" || method === "HEAD" ? undefined : "{}",
        }),
        env,
      });
      assert.equal(response.status, 200);
    }
    const ordinary = await onRequest({
      request: req("https://examtree.in/api/attempts"),
      env,
    });
    assert.equal(ordinary.status, 200);
    assert.ok(forwarded.slice(0, 10).every(x => x.url.startsWith("https://examtree-new.onrender.com/")));
    assert.equal(forwarded[10].url, cloudRun + "/api/attempts");
  } finally {
    globalThis.fetch = original;
  }
});


test("admin promotion is opt-in and keeps finance plus callbacks on Render", async () => {
  const cloudRun = "https://examtree-api-1083299267005.asia-south1.run.app";
  const savedFetch = globalThis.fetch;
  const seen = [];
  globalThis.fetch = async (request) => {
    seen.push(request.url);
    return Response.json({ ok: true });
  };
  try {
    const cases = [
      ["/api/admin/session/bootstrap", "POST", cloudRun],
      ["/api/admin/question-studio/review-page", "GET", cloudRun],
      ["/api/admin/notes-studio-v2/status", "GET", cloudRun],
      ["/api/admin/students", "GET", cloudRun],
      ["/api/admin/commerce/orders", "GET", "https://examtree-new.onrender.com"],
      ["/api/admin/commerce/products", "GET", "https://examtree-new.onrender.com"],
      ["/api/admin/commerce/coupons", "GET", "https://examtree-new.onrender.com"],
      ["/api/billing/cashfree/webhook", "POST", "https://examtree-new.onrender.com"],
      ["/api/commerce/orders/order-1/reconcile", "POST", "https://examtree-new.onrender.com"],
    ];
    for (const [path, method, destination] of cases) {
      const response = await onRequest({
        request: req("https://examtree.in" + path, method, method === "POST"
          ? { body: "{}", headers: { "Content-Type": "application/json" } } : {}),
        env: { EXAMTREE_API_UPSTREAM_ORIGIN: cloudRun, EXAMTREE_ADMIN_UPSTREAM: "cloud-run" },
      });
      assert.equal(response.status, 200);
      assert.equal(seen.at(-1), destination + path);
    }
    for (const badValue of [undefined, "", "render", "staging", "cloudrun"]) {
      const response = await onRequest({
        request: req("https://examtree.in/api/admin/question-studio/review-page"),
        env: { EXAMTREE_API_UPSTREAM_ORIGIN: cloudRun, EXAMTREE_ADMIN_UPSTREAM: badValue },
      });
      assert.equal(response.status, 200);
      assert.equal(seen.at(-1), "https://examtree-new.onrender.com/api/admin/question-studio/review-page");
    }
  } finally {
    globalThis.fetch = savedFetch;
  }
});


test("no-AI admin mode migrates only session and deterministic Question Studio", async () => {
  const old = globalThis.fetch;
  const upstream = "https://examtree-api-1083299267005.asia-south1.run.app";
  const legacy = "https://examtree-new.onrender.com";
  const seen = [];
  globalThis.fetch = async (request) => {
    seen.push(request.url);
    return Response.json({ ok: true });
  };
  try {
    const env = {
      EXAMTREE_API_UPSTREAM_ORIGIN: upstream,
      EXAMTREE_ADMIN_UPSTREAM: "cloud-run-deterministic",
    };
    const cases = [
      ["/api/admin/session", upstream],
      ["/api/admin/session/bootstrap", upstream],
      ["/api/admin/question-studio/capabilities", upstream],
      ["/api/admin/question-studio/review-page?page=1", upstream],
      ["/api/admin/question-studio/runs", upstream],
      ["/api/admin/notes-studio-v2/capabilities", legacy],
      ["/api/admin/notes-studio-v2/notes/generate", legacy],
      ["/api/admin/notes-studio/capabilities", legacy],
      ["/api/admin/current-affairs", legacy],
      ["/api/admin/commerce/orders", legacy],
      ["/api/admin/questions", legacy],
      ["/api/admin/students", legacy],
      ["/api/admin/session-evil", legacy],
      ["/api/admin/question-studio-ai", legacy],
      ["/api/admin", legacy],
      ["/api/billing/cashfree/webhook", legacy],
      ["/api/commerce/orders/order-id/reconcile", legacy],
      ["/api/student/profile", upstream],
    ];
    for (const [path, destination] of cases) {
      const response = await onRequest({
        request: req("https://examtree.in" + path),
        env,
      });
      assert.equal(response.status, 200, path);
      assert.equal(seen.at(-1), destination + path, path);
    }
    // Fail closed to Render if the admin variable is unset or malformed.
    for (const value of [undefined, "cloud-run-determ", "Cloud-run-deterministic", "true"]) {
      const response = await onRequest({
        request: req("https://examtree.in/api/admin/question-studio/capabilities"),
        env: { EXAMTREE_API_UPSTREAM_ORIGIN: upstream, EXAMTREE_ADMIN_UPSTREAM: value },
      });
      assert.equal(response.status, 200);
      assert.equal(seen.at(-1), legacy + "/api/admin/question-studio/capabilities");
    }
  } finally {
    globalThis.fetch = old;
  }
});

test("manual approved-question reconciliation alone uses Cloud Run during deterministic handover", async () => {
  const upstream = "https://examtree-api-ttnfjefqka-el.a.run.app";
  const legacy = "https://examtree-new.onrender.com";
  const originalFetch = globalThis.fetch;
  const observed = [];
  globalThis.fetch = async (request) => {
    observed.push(request);
    return Response.json({ convertedCount: 0 });
  };
  try {
    const env = {
      EXAMTREE_API_UPSTREAM_ORIGIN: upstream,
      EXAMTREE_ADMIN_UPSTREAM: "cloud-run-deterministic",
    };
    for (const [path, method, destination] of [
      ["/api/admin/questions/reconcile-approved", "POST", upstream],
      ["/api/admin/questions/reconcile-approved", "GET", legacy],
      ["/api/admin/questions/reconcile-approved/other", "POST", legacy],
      ["/api/admin/questions/reconcile-approved-evil", "POST", legacy],
      ["/api/admin/questions", "GET", legacy],
      ["/api/admin/questions/published", "GET", legacy],
      ["/api/admin/questions/123/actions/publish", "POST", legacy],
      ["/api/admin/commerce/orders", "POST", legacy],
      ["/api/admin/tests", "GET", legacy],
      ["/api/admin/question-studio/review-page", "GET", upstream],
      ["/api/student/profile", "GET", upstream],
    ]) {
      const response = await onRequest({
        request: req("https://examtree.in" + path, method, {
          headers: { "Authorization": "Bearer test-admin-token", "Content-Type": "application/json" },
          body: method === "POST" ? "{}" : undefined,
        }),
        env,
      });
      assert.equal(response.status, 200, path);
      assert.equal(observed.at(-1).url, destination + path, path);
      assert.equal(observed.at(-1).headers.get("Authorization"), "Bearer test-admin-token");
    }
    // Without the explicit admin handover flag, reconciliation stays on Render.
    for (const value of [undefined, "render", "cloud-run-determ", "true"]) {
      const response = await onRequest({
        request: req("https://examtree.in/api/admin/questions/reconcile-approved", "POST", { body: "{}" }),
        env: { EXAMTREE_API_UPSTREAM_ORIGIN: upstream, EXAMTREE_ADMIN_UPSTREAM: value },
      });
      assert.equal(response.status, 200);
      assert.equal(observed.at(-1).url, legacy + "/api/admin/questions/reconcile-approved");
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Cloud Run only mode requires independent finance handover switch", async () => {
  const upstream = "https://examtree-api-1083299267005.asia-south1.run.app";
  const legacy = "https://examtree-new.onrender.com";
  const original = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (request) => {
    calls.push(request.url);
    return Response.json({ ok: true });
  };
  const paths = [
    "/api/admin/session/bootstrap",
    "/api/admin/notes-studio-v2/capabilities",
    "/api/admin/commerce/products/access-policies",
    "/api/admin/commerce/orders",
    "/api/commerce/orders/example/reconcile",
    "/api/billing/cashfree/webhook",
    "/api/packages/verify",
  ];
  try {
    for (const financeFlag of [undefined, "render", "cloud-run"]) {
      const env = {
        EXAMTREE_API_UPSTREAM_ORIGIN: upstream,
        EXAMTREE_ADMIN_UPSTREAM: "cloud-run",
        EXAMTREE_FINANCE_UPSTREAM: financeFlag,
      };
      for (let i = 0; i < paths.length; i++) {
        const path = paths[i];
        const financePath = i >= 2;
        const response = await onRequest({
          request: req("https://examtree.in" + path, path.includes("webhook") ? "POST" : "GET",
            path.includes("webhook") ? { body: "{}", headers: { "Content-Type": "application/json" } } : {}),
          env,
        });
        assert.equal(response.status, 200);
        assert.equal(calls.at(-1), (financePath && financeFlag !== "cloud-run" ? legacy : upstream) + path);
      }
    }
    // The finance flag alone must not bypass conservative admin routing.
    const response = await onRequest({
      request: req("https://examtree.in/api/admin/commerce/orders"),
      env: { EXAMTREE_API_UPSTREAM_ORIGIN: upstream, EXAMTREE_FINANCE_UPSTREAM: "cloud-run" },
    });
    assert.equal(response.status, 200);
    assert.equal(calls.at(-1), legacy + "/api/admin/commerce/orders");
  } finally {
    globalThis.fetch = original;
  }
});

test("tagged admin canary routes only non-financial admin requests and cannot replace student or finance", async () => {
  const { configuredAdminCanaryOrigin } = await import("../functions/api/[[path]].js");
  const candidate = "https://admin-candidate---examtree-api-ttnfjefqka-el.a.run.app";
  const student = "https://examtree-api-ttnfjefqka-el.a.run.app";
  const render = "https://examtree-new.onrender.com";
  assert.equal(configuredAdminCanaryOrigin({ EXAMTREE_ADMIN_CANARY_ORIGIN: candidate }), candidate);
  for (const invalid of [
    "https://evil.example",
    "http://admin-candidate---examtree-api-ttnfjefqka-el.a.run.app",
    "https://admin-candidate---examtree-api-ttnfjefqka-el.a.run.app/evil",
    "https://admin-candidate---examtree-api-staging-ttnfjefqka-el.a.run.app",
    "https://admin-candidate---examtree-api-ttnfjefqka-el.a.run.app.evil.example",
  ]) assert.throws(() => configuredAdminCanaryOrigin({ EXAMTREE_ADMIN_CANARY_ORIGIN: invalid }));

  const original = globalThis.fetch;
  const forwarded = [];
  globalThis.fetch = async request => {
    forwarded.push(request.url);
    return Response.json({ ok: true });
  };
  try {
    const env = {
      EXAMTREE_ADMIN_UPSTREAM: "cloud-run-deterministic",
      EXAMTREE_ADMIN_CANARY_ORIGIN: candidate,
      EXAMTREE_API_UPSTREAM_ORIGIN: student,
    };
    for (const [path, expected, method] of [
      ["/api/admin/session/bootstrap", candidate, "POST"],
      ["/api/admin/question-studio/capabilities", candidate, "GET"],
      ["/api/admin/notes-studio-v2/capabilities", candidate, "GET"],
      ["/api/admin/current-affairs", candidate, "GET"],
      ["/api/admin/commerce/products", render, "GET"],
      ["/api/admin/commerce/orders", render, "GET"],
      ["/api/billing/cashfree/webhook", render, "POST"],
      ["/api/tests", student, "GET"],
    ]) {
      const response = await onRequest({
        request: req("https://examtree.in" + path, method,
          method === "POST" ? { body: "{}", headers: { "content-type": "application/json" } } : {}),
        env,
      });
      assert.equal(response.status, 200, path);
      assert.equal(forwarded.at(-1), expected + path, path);
    }
    // Without candidate flag, maintain current behavior; invalid candidate fails closed.
    let response = await onRequest({
      request: req("https://examtree.in/api/admin/session/bootstrap", "POST", { body: "{}" }),
      env: { EXAMTREE_ADMIN_UPSTREAM: "cloud-run-deterministic", EXAMTREE_API_UPSTREAM_ORIGIN: student },
    });
    assert.equal(response.status, 200);
    assert.equal(forwarded.at(-1), student + "/api/admin/session/bootstrap");
    response = await onRequest({
      request: req("https://examtree.in/api/admin/session/bootstrap", "POST", { body: "{}" }),
      env: { ...env, EXAMTREE_ADMIN_CANARY_ORIGIN: "https://attacker.invalid" },
    });
    assert.equal(response.status, 503);
    assert.equal((await response.json()).code, "ADMIN_CANARY_UPSTREAM_MISCONFIGURED");
  } finally { globalThis.fetch = original; }
});

test("native localization candidate only receives exact authenticated Hindi/Punjabi preview POST", async () => {
  const { configuredNativeLocalizationCandidateOrigin } = await import("../functions/api/[[path]].js");
  const candidate = "https://native-localization-candidate---examtree-api-ttnfjefqka-el.a.run.app";
  const live = "https://examtree-api-ttnfjefqka-el.a.run.app";
  const render = "https://examtree-new.onrender.com";
  assert.equal(configuredNativeLocalizationCandidateOrigin({EXAMTREE_NATIVE_LOCALIZATION_CANDIDATE_ORIGIN:candidate}),candidate);
  for(const bad of [
    "http://native-localization-candidate---examtree-api-ttnfjefqka-el.a.run.app",
    "https://native-localization-candidate---examtree-api-staging-ttnfjefqka-el.a.run.app",
    "https://native-localization-candidate---examtree-api-ttnfjefqka-el.a.run.app/other",
    "https://native-localization-candidate---examtree-api-ttnfjefqka-el.a.run.app.evil",
    "https://evil.example",
  ]) assert.throws(()=>configuredNativeLocalizationCandidateOrigin({
    EXAMTREE_NATIVE_LOCALIZATION_CANDIDATE_ORIGIN:bad,
  }));
  const original=globalThis.fetch;
  const forwarded=[];
  globalThis.fetch=async (request)=>{
    forwarded.push(request);
    return Response.json({saved:false,approved:false});
  };
  try {
    const id="01111111-1111-4111-8111-111111111111";
    const base=`/api/admin/translations/questions/${id}/languages/hi/existing-localization`;
    const env={
      EXAMTREE_NATIVE_LOCALIZATION_CANDIDATE_ORIGIN:candidate,
      EXAMTREE_ADMIN_UPSTREAM:"cloud-run-deterministic",
      EXAMTREE_API_UPSTREAM_ORIGIN:live,
    };
    for(const [path,method,upstream] of [
      [base,"POST",candidate],
      [base.replace("/hi/","/pa/"),"POST",candidate],
      [base,"GET",render],
      [base.replace("/hi/","/en/"),"POST",render],
      [base.replace("/existing-localization","/suggest"),"POST",render],
      [base+"/other","POST",render],
      [base+"-spoof","POST",render],
      [`/api/admin/translations/questions/${id}/languages/hi`,"PUT",render],
      ["/api/admin/translations/queue","GET",render],
      ["/api/admin/questions/reconcile-approved","POST",live],
      ["/api/admin/session","GET",live],
      ["/api/student/profile","GET",live],
      ["/api/admin/commerce/orders","POST",render],
    ]) {
      const response=await onRequest({
        request:req("https://examtree.in"+path,method,{
          headers:{"Authorization":"Bearer admin-session","Content-Type":"application/json"},
          body:["GET","HEAD"].includes(method)?undefined:"{}",
        }),
        env,
      });
      assert.equal(response.status,200,`${method} ${path}`);
      const sent=forwarded.at(-1);
      assert.equal(sent.url,upstream+path,`${method} ${path}`);
      assert.equal(sent.headers.get("Authorization"),"Bearer admin-session");
    }
    // Missing flag is safe: old Render behavior, never implicit candidate.
    await onRequest({
      request:req("https://examtree.in"+base,"POST",{body:"{}"}),
      env:{EXAMTREE_ADMIN_UPSTREAM:"cloud-run-deterministic",EXAMTREE_API_UPSTREAM_ORIGIN:live},
    });
    assert.equal(forwarded.at(-1).url,render+base);
    // An invalid configured URL must not silently leak to Render.
    const broken=await onRequest({
      request:req("https://examtree.in"+base,"POST",{body:"{}"}),
      env:{...env,EXAMTREE_NATIVE_LOCALIZATION_CANDIDATE_ORIGIN:"https://evil.example"},
    });
    assert.equal(broken.status,503);
    assert.equal((await broken.json()).code,"NATIVE_LOCALIZATION_CANDIDATE_MISCONFIGURED");
    // The canary remains strictly inert unless the deterministic admin phase is enabled.
    await onRequest({
      request:req("https://examtree.in"+base,"POST",{body:"{}"}),
      env:{...env,EXAMTREE_ADMIN_UPSTREAM:"render"},
    });
    assert.equal(forwarded.at(-1).url,render+base);
  } finally {
    globalThis.fetch=original;
  }
});

test("Review Queue native locale preview canary is opt-in and limited to one read-only item route", async () => {
  const candidate="https://native-localization-candidate---examtree-api-ttnfjefqka-el.a.run.app";
  const live="https://examtree-api-ttnfjefqka-el.a.run.app";
  const original=globalThis.fetch;
  const observed=[];
  globalThis.fetch=async request=>{
    observed.push(request);
    return Response.json({source:{language:"en"},variants:[]});
  };
  try {
    const id="01111111-1111-4111-8111-111111111111";
    const path=`/api/admin/question-studio/items/${id}/native-localizations`;
    const env={
      EXAMTREE_ADMIN_UPSTREAM:"cloud-run-deterministic",
      EXAMTREE_API_UPSTREAM_ORIGIN:live,
      EXAMTREE_NATIVE_LOCALIZATION_CANDIDATE_ORIGIN:candidate,
      EXAMTREE_NATIVE_REVIEW_CANDIDATE_ENABLED:"true",
    };
    for(const [target,method,destination] of [
      [path+"?version=2","GET",candidate],
      [path+"?version=2","POST",live],
      [path+"/extra","GET",live],
      [path+"-other","GET",live],
      [path.replace("/native-localizations","/approve"),"POST",live],
      ["/api/admin/question-studio/runs","POST",live],
      ["/api/admin/question-studio/review-page","GET",live],
      ["/api/admin/session","GET",live],
    ]) {
      const result=await onRequest({
        request:req("https://examtree.in"+target,method,{
          headers:{"Authorization":"Bearer admin","Content-Type":"application/json"},
          body:method==="POST"?"{}":undefined,
        }),env,
      });
      assert.equal(result.status,200,method+" "+target);
      assert.equal(observed.at(-1).url,destination+target,method+" "+target);
      assert.equal(observed.at(-1).headers.get("Authorization"),"Bearer admin");
    }
    // New Review Queue GETs are explicitly marked by the frontend. A
    // browser/caller without the marker retains the old production route.
    for(const path of [
      "/api/admin/question-studio/review-page?page=1",
      "/api/admin/question-studio/review-duplicates?itemIds="+id,
    ]){
      await onRequest({request:req("https://examtree.in"+path,"GET",{
        headers:{"X-Examtree-Review-Read":"native-candidate","Authorization":"Bearer admin"},
      }),env});
      assert.equal(observed.at(-1).url,candidate+path);
      await onRequest({request:req("https://examtree.in"+path,"GET"),env});
      assert.equal(observed.at(-1).url,live+path);
    }
    await onRequest({request:req("https://examtree.in/api/admin/question-studio/review-page","POST",{
      headers:{"X-Examtree-Review-Read":"native-candidate"},body:"{}",
    }),env});
    assert.equal(observed.at(-1).url,live+"/api/admin/question-studio/review-page");
    for(const candidateFlag of [undefined,"false","yes"]) {
      await onRequest({
        request:req("https://examtree.in"+path+"?version=2","GET"),
        env:{...env,EXAMTREE_NATIVE_REVIEW_CANDIDATE_ENABLED:candidateFlag},
      });
      assert.equal(observed.at(-1).url,live+path+"?version=2");
    }
    const invalid=await onRequest({
      request:req("https://examtree.in"+path+"?version=2","GET"),
      env:{...env,EXAMTREE_NATIVE_LOCALIZATION_CANDIDATE_ORIGIN:"https://attacker.example"},
    });
    assert.equal(invalid.status,503);
    assert.equal((await invalid.json()).code,"NATIVE_LOCALIZATION_CANDIDATE_MISCONFIGURED");
  } finally {globalThis.fetch=original;}
});

test("grouped language approval follows the individual editorial route only under both production flags", async () => {
  const admin = "https://admin-candidate---examtree-api-ttnfjefqka-el.a.run.app";
  const native = "https://native-localization-candidate---examtree-api-ttnfjefqka-el.a.run.app";
  const env = {
    EXAMTREE_ADMIN_UPSTREAM: "cloud-run-deterministic",
    EXAMTREE_ADMIN_CANARY_ORIGIN: admin,
    EXAMTREE_NATIVE_LOCALIZATION_CANDIDATE_ORIGIN: native,
    EXAMTREE_NATIVE_REVIEW_CANDIDATE_ENABLED: "true",
    EXAMTREE_NATIVE_EDITORIAL_ENABLED: "true",
  };
  const path = "/api/admin/question-studio/native-editorial/approve-selected";
  const single = "/api/admin/question-studio/items/01111111-1111-4111-8111-111111111111/native-editorial/approve-languages";
  const original = globalThis.fetch;
  const body = JSON.stringify({ items: [{ languages: ["pa"] }] });
  try {
    let forwarded;
    globalThis.fetch = async request => {
      forwarded = request;
      return Response.json({ results: [] });
    };
    for (const [route, method, overrides, expected] of [
      [single, "POST", {}, native],
      [path, "POST", {}, native],
      [path, "GET", {}, admin],
      [path + "/other", "POST", {}, admin],
      [path, "POST", { EXAMTREE_NATIVE_EDITORIAL_ENABLED: "false" }, admin],
      [path, "POST", { EXAMTREE_NATIVE_REVIEW_CANDIDATE_ENABLED: "false" }, admin],
      ["/api/admin/question-studio/items/bulk", "PATCH", {}, admin],
    ]) {
      const result = await onRequest({
        request: req("https://examtree.in" + route, method, {
          headers: { Authorization: "Bearer fixture", "Content-Type": "application/json" },
          body: method === "GET" ? undefined : body,
        }),
        env: { ...env, ...overrides },
      });
      assert.equal(result.status, 200);
      assert.equal(forwarded.url, expected + route);
      assert.equal(forwarded.headers.get("Authorization"), "Bearer fixture");
      if (method !== "GET") assert.equal(await forwarded.text(), body);
    }
  } finally { globalThis.fetch = original; }
});
