import test from "node:test";
import assert from "node:assert/strict";
import {onRequest} from "../functions/_middleware.js";

const env = {COMING_SOON_MODE:"true", ASSETS:{fetch:url=>new Response(url)}};
function visit(path, host="examtree.in", settings=env, options={}) {
  return onRequest({request:new Request("https://"+host+path,options),env:settings,next:()=> "pass"});
}
test("production documents only",async()=>{
  for (const host of ["www.examtree.in","examtree.in"]) {
    for (const path of ["/","/store","/test/1","/login/student","/index.html","/resources/item/123","/current-affairs/store","/current-affairs/article/abc/other","/resources/notes","/daily-reader"]) {
      assert.equal(await (await visit(path,host)).text(),"https://"+host+"/launch");
    }
  }
  for (const path of ["/api/me","/admin","/admin/content","/login/admin","/assets/app.js","/launch-books.webp"])
    assert.equal(await visit(path),"pass");
  for (const host of ["blog.examtree.in","test.examtree.in","preview.pages.dev"])
    assert.equal(await visit("/",host),"pass");
  assert.equal(await visit("/",undefined,{}),"pass");
});
test("store only valid same-origin signups, report failures",async()=>{
  const list = new Map();
  const signup = async (body,origin="https://examtree.in",storage=list) =>
    (await visit("/launch-list",undefined,{...env,LAUNCH_LIST:{put:storage.set?.bind(storage)}},
      {method:"POST",body,headers:{origin,"Content-Length":String(body.length)}})).status;
  assert.equal(await signup("bad"),422);
  assert.equal(await signup("a@example.com","https://other.example"),403);
  assert.equal(await signup("a@example.com",undefined,{}),503);
  assert.equal(await signup("A@example.com"),204);
  assert.equal(await signup("a@example.com"),204);
  assert.equal(list.size,1);
});

test("public reader and dated links use the isolated entry",async()=>{
  for (const path of ["/current-affairs","/current-affairs/?lang=pa","/current-affairs/article/abc-123","/current-affairs/article/abc/0123abcf"]) {
    assert.equal(await (await visit(path)).text(),"https://examtree.in/daily-reader");
  }
  const redirect = await visit("/resources/current-affairs?lang=hi");
  assert.equal(redirect.headers.get("location"),"https://examtree.in/current-affairs?lang=hi");
  assert.equal(await visit("/current-affairs",undefined,{COMING_SOON_MODE:"false"}),"pass");
});

test("public PDF fonts pass through without reopening paused pages",async()=>{
  const filenames = ["inter-400","inter-700","noto-hi-400","noto-hi-700","noto-pa-400","noto-pa-700","oswald-bold"];
  for (const host of ["www.examtree.in","examtree.in"]) {
    for (const font of filenames) {
      const path = "/fonts/examtree-pdf-" + font + ".woff";
      assert.equal(await visit(path, host), "pass");
      assert.equal(await visit(path, host, env, {method:"HEAD"}), "pass");
    }
    for (const path of ["/fonts/examtree-pdf-other.woff","/fonts/examtree-pdf-inter-400.woff/subpage","/store","/login/student"]) {
      assert.equal(await (await visit(path,host)).text(),"https://"+host+"/launch");
    }
  }
});
