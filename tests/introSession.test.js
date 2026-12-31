import assert from "node:assert/strict";
import test from "node:test";
import { markSeen, readSeen } from "../src/components/intro/introSession.js";

function replaceStorage(t, descriptor) {
  const original = Object.getOwnPropertyDescriptor(globalThis, "sessionStorage");
  Object.defineProperty(globalThis, "sessionStorage", { configurable: true, ...descriptor });
  t.after(() => {
    if (original) Object.defineProperty(globalThis, "sessionStorage", original);
    else delete globalThis.sessionStorage;
  });
}

test("remembers the intro within the session", (t) => {
  const values = new Map();
  replaceStorage(t, {
    value: {
      getItem: (key) => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
    },
  });

  assert.equal(readSeen(), false);
  markSeen();
  assert.equal(readSeen(), true);
});

test("continues when session storage access throws", (t) => {
  replaceStorage(t, {
    get() { throw new Error("Session storage is unavailable"); },
  });

  assert.equal(readSeen(), false);
  assert.doesNotThrow(markSeen);
});
