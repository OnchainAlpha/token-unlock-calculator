// The cliff releases a fixed share. The following months split the balance.
function schedule(total, cliff, percent, months) {
  const within = (value, min, max) => Number.isInteger(value) && value >= min && value <= max;
  if (
    !within(total, 1, 1000000000) ||
    !within(cliff, 0, 24) ||
    !within(percent, 0, 100) ||
    !within(months, 1, 48)
  ) {
    throw new RangeError("Check allocation, cliff month, release percentage and vesting period.");
  }
  const initial = Math.floor((total * percent) / 100);
  const rows = [];
  let previous = 0;
  for (let month = 0; month <= cliff + months; month++) {
    // Round down cumulative vesting so the final release includes all whole tokens.
    const unlocked =
      month < cliff ? 0 : initial + Math.floor(((total - initial) * (month - cliff)) / months);
    rows.push({ month, release: unlocked - previous, unlocked, locked: total - unlocked });
    previous = unlocked;
  }
  return rows;
}

if (typeof module !== "undefined") module.exports = { schedule };
