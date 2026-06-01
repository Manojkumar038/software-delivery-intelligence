function roundMoney(value) { return Math.round((Number(value) + Number.EPSILON) * 100) / 100; }
function assertNonNegative(value, field) {
  if (!Number.isFinite(Number(value)) || Number(value) < 0) throw new TypeError(`${field} must be a non-negative number`);
}
module.exports = { roundMoney, assertNonNegative };