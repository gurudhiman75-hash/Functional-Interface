const hosts = new Set(["examtree.in", "www.examtree.in"]);

export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  if (env.COMING_SOON_MODE !== "true" || !hosts.has(url.hostname)) return next();
  const path = url.pathname;
  if (/^\/(?:admin|api|assets|login\/admin|__)(?:\/|$)/.test(path)
      || ["/favicon.svg", "/launch-books.webp", "/robots.txt"].includes(path)) return next();

  if (path === "/launch-list" && request.method === "POST") {
    if (request.headers.get("Origin") !== url.origin) return new Response(null, {status:403});
    const size = Number(request.headers.get("Content-Length"));
    if (!size || size > 512) return new Response(null, {status:400});
    const email = (await request.text()).trim().toLowerCase();
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return new Response(null, {status:422});
    try {
      const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(email));
      const key = Array.from(new Uint8Array(digest), n => n.toString(16).padStart(2,"0")).join("");
      await env.LAUNCH_LIST.put(key, JSON.stringify({ email, joined: new Date().toISOString() }));
      return new Response(null, {status:204});
    } catch {
      return new Response(null, {status:503});
    }
  }
  if (!["GET","HEAD"].includes(request.method)) return next();
  if (/^\/resources\/current-affairs\/?$/.test(path)) {
    return Response.redirect(url.origin + "/current-affairs" + url.search, 302);
  }
  const reader = /^\/current-affairs(?:\/article\/[A-Za-z0-9_-]{1,128}(?:\/[a-f0-9]{8})?)?\/?$/.test(path);
  const page = await env.ASSETS.fetch(new URL(reader ? "/daily-reader" : "/launch", url.origin).href);
  return new Response(request.method === "HEAD" ? null : page.body, {
    status: page.status,
    headers: {"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}
  });
}
