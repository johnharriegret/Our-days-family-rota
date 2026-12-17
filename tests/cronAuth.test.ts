import { test } from "node:test";
import assert from "node:assert/strict";
import { isAuthorizedCron } from "../src/lib/cronAuth.ts";

test("keep-alive cron accepts only the exact bearer secret", () => {
  assert.equal(isAuthorizedCron("Bearer s3cret", "s3cret"), true);
  assert.equal(isAuthorizedCron("Bearer wrong", "s3cret"), false);
  assert.equal(isAuthorizedCron("s3cret", "s3cret"), false);
  assert.equal(isAuthorizedCron(null, "s3cret"), false);
});

test("keep-alive cron fails closed when no secret is configured", () => {
  assert.equal(isAuthorizedCron("Bearer ", ""), false);
  assert.equal(isAuthorizedCron("Bearer undefined", undefined), false);
  assert.equal(isAuthorizedCron(null, undefined), false);
});
