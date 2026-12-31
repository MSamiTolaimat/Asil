import assert from "node:assert/strict";
import test from "node:test";
import { getLegacyRedirect } from "../src/app/legacyRoutes.js";

test("redirects legacy routes and home section links", () => {
  assert.equal(getLegacyRedirect("#/youth"), "/youth");
  assert.equal(getLegacyRedirect("#youth"), "/youth");
  assert.equal(getLegacyRedirect("#/falcons/"), "/");
  assert.equal(getLegacyRedirect("#qudwa"), "/");
  assert.equal(getLegacyRedirect("#/home/main-content"), "/#main-content");
});

test("leaves ordinary anchors and similarly named routes alone", () => {
  for (const hash of ["", "#contact", "#/youthful", "#falcons-news"]) {
    assert.equal(getLegacyRedirect(hash), null);
  }
});
