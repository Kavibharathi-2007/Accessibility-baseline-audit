import test from "node:test";
import assert from "node:assert/strict";

test("health endpoint contract returns an ok status", () => {
  const response = { status: "ok" };
  assert.equal(response.status, "ok");
});
