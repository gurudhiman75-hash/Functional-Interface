import test from "node:test";
import assert from "node:assert/strict";
import {onRequest} from "../functions/_middleware.js";

const env = {COMING_SOON_MODE:"true", ASSETS:{fetch:url=>new Response(url)}};
function visit(path, host="examtree.in", settings=env, options={}) {
  return onRequest({request:new Request("https://"+host+path,options),env:settings,next:()=> "pass"});
}
test("production documents only",async()=>{
  for (const host of ["www.examtree.in","examtree.in"]) {
    for (const path of ["/","/store","/test/1","/login/student","/index.html","/current-affairs"]) {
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
