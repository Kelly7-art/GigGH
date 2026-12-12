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
