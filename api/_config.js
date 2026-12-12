// PRICES in GHS: { size in GB: price the customer sees and pays }.
module.exports = {
  PRICES: {
    MTN:     { 5: 20, 8: 30, 10: 40, 15: 55, 20: 70, 30: 90, 40: 105 },
    TELECEL: { 6: 20, 10: 35, 12: 40, 15: 55, 20: 70, 30: 90, 40: 105 },
    AT:      { 6: 20, 8: 30, 10: 40, 15: 55, 20: 70, 30: 90, 40: 105 }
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
