/* FinanceRatios 2.0.0 | (c) 2015 Bernard Avenatti | MIT
 * Changelog 2.0.0: corrected legacy formulas, strict validation, expanded metrics, modular API.
 */
const {metric} = require("./core.cjs");
module.exports = {
  growthRate: metric("growthRate", ["current", "prior"], (current,prior) => (current-prior)/prior),
  compoundAnnualGrowthRate: metric("compoundAnnualGrowthRate", ["ending", "beginning", "years"], (ending,beginning,years) => Math.pow(ending/beginning,1/years)-1),
  sustainableGrowthRate: metric("sustainableGrowthRate", ["roe", "retention"], (roe,retention) => roe*retention/(1-roe*retention)),
  internalGrowthRate: metric("internalGrowthRate", ["roa", "retention"], (roa,retention) => roa*retention/(1-roa*retention)),
  simpleReturn: metric("simpleReturn", ["ending", "beginning", "income"], (ending,beginning,income) => (ending-beginning+income)/beginning),
  annualizedReturn: metric("annualizedReturn", ["totalReturn", "years"], (totalReturn,years) => Math.pow(1+totalReturn,1/years)-1),
};
