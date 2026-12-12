// PRICES in GHS: { size in GB: price }. EDIT to your own selling prices.
// These numbers are only examples. Only this file decides the price.
const mk = (rate, sizes) => Object.fromEntries(sizes.map(s => [s, Math.round(s * rate * 100) / 100]));
module.exports = {
  PRICES: {
    MTN:     mk(4.8, [1, 2, 3, 4, 5, 6, 8, 10, 15, 20]),
    TELECEL: mk(5.2, [1, 2, 3, 5, 7, 10, 15, 20]),
    AT:      mk(4.0, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20, 25])
  }
};

// ===== Nardopay fees (from the checkout screen): 4% + 10.5% + GHS 0.13, added ON TOP of the amount =====
// If Nardopay changes its fees, change these 3 numbers.
const FEE_TRANSACTION = 0.04, FEE_PROCESSING = 0.105, FEE_FIXED_PESEWAS = 13;

// Work in pesewas (whole numbers) so there are no rounding surprises.
const totalPaid = (c) => c + Math.round(c * FEE_TRANSACTION) + Math.round(c * FEE_PROCESSING) + FEE_FIXED_PESEWAS;

// Give the price shown on the site (cedis). Get the amount to send to Nardopay (cedis),
// so that amount + fees = the price shown, and never more than it.
function baseAmount(price) {
  const target = Math.round(price * 100);
  let c = Math.max(1, Math.floor((target - FEE_FIXED_PESEWAS) / (1 + FEE_TRANSACTION + FEE_PROCESSING)));
  while (c > 1 && totalPaid(c) > target) c--;
  while (totalPaid(c + 1) <= target) c++;
  return c / 100;
}
module.exports.baseAmount = baseAmount;
module.exports.totalPaid = (a) => totalPaid(Math.round(a * 100)) / 100;
