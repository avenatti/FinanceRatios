/* FinanceRatios 2.0.0 | (c) 2015 Bernard Avenatti | MIT
 * Changelog 2.0.0: corrected legacy formulas, strict validation, expanded metrics, modular API.
 */
const {metric} = require("./core.cjs");
module.exports = {
  futureValue: metric("futureValue", ["principal", "rate", "periods"], (principal,rate,periods) => principal*Math.pow(1+rate,periods)),
  presentValue: metric("presentValue", ["future", "rate", "periods"], (future,rate,periods) => future/Math.pow(1+rate,periods)),
  realReturn: metric("realReturn", ["nominal", "inflation"], (nominal,inflation) => (1+nominal)/(1+inflation)-1),
  weightedAverageCostOfCapital: metric("weightedAverageCostOfCapital", ["equityWeight", "debtWeight", "costEquity", "costDebt", "taxRate"], (equityWeight,debtWeight,costEquity,costDebt,taxRate) => equityWeight*costEquity+debtWeight*costDebt*(1-taxRate)),
  capm: metric("capm", ["riskFree", "beta", "marketReturn"], (riskFree,beta,marketReturn) => riskFree+beta*(marketReturn-riskFree)),
  breakEvenUnits: metric("breakEvenUnits", ["fixedCosts", "price", "variableCost"], (fixedCosts,price,variableCost) => fixedCosts/(price-variableCost)),
  contributionMargin: metric("contributionMargin", ["sales", "variableCosts"], (sales,variableCosts) => (sales-variableCosts)/sales),
  interestExpense: metric("interestExpense", ["principal", "rate"], (principal,rate) => principal*rate),
};
