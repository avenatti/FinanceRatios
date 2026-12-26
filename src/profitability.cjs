/* FinanceRatios 2.0.0 | (c) 2015 Bernard Avenatti | MIT
 * Changelog 2.0.0: corrected legacy formulas, strict validation, expanded metrics, modular API.
 */
const {metric} = require("./core.cjs");
module.exports = {
  profitMargin: metric("profitMargin", ["netIncome", "sales"], (netIncome,sales) => netIncome/sales),
  ROA: metric("ROA", ["netIncome", "assets"], (netIncome,assets) => netIncome/assets),
  ROE: metric("ROE", ["netIncome", "equity"], (netIncome,equity) => netIncome/equity),
  grossProfit: metric("grossProfit", ["sales", "cogs"], (sales,cogs) => sales-cogs),
  grossMargin: metric("grossMargin", ["sales", "cogs"], (sales,cogs) => (sales-cogs)/sales),
  operatingMargin: metric("operatingMargin", ["ebit", "sales"], (ebit,sales) => ebit/sales),
  ebitdaMargin: metric("ebitdaMargin", ["ebitda", "sales"], (ebitda,sales) => ebitda/sales),
  returnOnCapitalEmployed: metric("returnOnCapitalEmployed", ["ebit", "capitalEmployed"], (ebit,capitalEmployed) => ebit/capitalEmployed),
  returnOnInvestedCapital: metric("returnOnInvestedCapital", ["nopat", "investedCapital"], (nopat,investedCapital) => nopat/investedCapital),
  nopat: metric("nopat", ["ebit", "taxRate"], (ebit,taxRate) => ebit*(1-taxRate)),
  dupontROE: metric("dupontROE", ["margin", "assetTurnover", "equityMultiplier"], (margin,assetTurnover,equityMultiplier) => margin*assetTurnover*equityMultiplier),
  dupontROE5: metric("dupontROE5", ["taxBurden", "interestBurden", "ebitMargin", "assetTurnover", "equityMultiplier"], (taxBurden,interestBurden,ebitMargin,assetTurnover,equityMultiplier) => taxBurden*interestBurden*ebitMargin*assetTurnover*equityMultiplier),
};
