const test = require("node:test");
const assert = require("node:assert/strict");
const { schedule } = require("./model.js");

test("cliff and monthly releases start on separate dates", () => {
  const rows = schedule(1200000, 6, 20, 24);
  assert.equal(rows[5].unlocked, 0);
  assert.equal(rows[6].release, 240000);
  assert.equal(rows[7].release, 40000);
  assert.deepEqual(rows[12], { month: 12, release: 40000, unlocked: 480000, locked: 720000 });
  assert.equal(rows[30].unlocked, 1200000);
});

test("zero cliff, zero upfront and all upfront are supported", () => {
  assert.deepEqual(
    schedule(50, 0, 0, 2).map((row) => row.release),
    [0, 25, 25],
  );
  assert.deepEqual(
    schedule(50, 1, 100, 2).map((row) => row.release),
    [0, 50, 0, 0],
  );
});

test("cumulative rounding conserves every token", () => {
  assert.deepEqual(
    schedule(11, 0, 25, 4).map((row) => row.release),
    [2, 2, 2, 2, 3],
  );
  for (const total of [1, 7, 1000000000]) {
    const rows = schedule(total, 24, 33, 48);
    assert.ok(rows.every((row) => row.release >= 0 && row.unlocked + row.locked === total));
    assert.equal(
      rows.reduce((sum, row) => sum + row.release, 0),
      total,
    );
  }
});

test("invalid inputs do not produce a schedule", () => {
  for (const params of [
    [0, 1, 2, 3],
    [3.1, 0, 0, 5],
    [1, -1, 0, 1],
    [1, 0, 101, 2],
    [1, 0, 0, 0],
  ]) {
    assert.throws(() => schedule(...params), RangeError);
  }
});
