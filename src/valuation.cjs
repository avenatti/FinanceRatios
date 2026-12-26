/* FinanceRatios 2.0.0 | (c) 2015 Bernard Avenatti | MIT
 * Changelog 2.0.0: corrected legacy formulas, strict validation, expanded metrics, modular API.
 */
const {metric} = require("./core.cjs");
module.exports = {
  priceEarningsRatio: metric("priceEarningsRatio", ["price", "eps"], (price,eps) => price/eps),
  marketToBookRatio: metric("marketToBookRatio", ["price", "bookValuePerShare"], (price,bookValuePerShare) => price/bookValuePerShare),
  eVMultiple: metric("eVMultiple", ["enterpriseValue", "ebitda"], (enterpriseValue,ebitda) => enterpriseValue/ebitda),
  marketCapitalization: metric("marketCapitalization", ["price", "shares"], (price,shares) => price*shares),
  enterpriseValue: metric("enterpriseValue", ["marketCap", "debt", "preferredStock", "minorityInterest", "cash"], (marketCap,debt,preferredStock,minorityInterest,cash) => marketCap+debt+preferredStock+minorityInterest-cash),
  priceToSales: metric("priceToSales", ["marketCap", "sales"], (marketCap,sales) => marketCap/sales),
  priceToCashFlow: metric("priceToCashFlow", ["marketCap", "cashFlow"], (marketCap,cashFlow) => marketCap/cashFlow),
  priceToFreeCashFlow: metric("priceToFreeCashFlow", ["marketCap", "freeCashFlow"], (marketCap,freeCashFlow) => marketCap/freeCashFlow),
  evToSales: metric("evToSales", ["enterpriseValue", "sales"], (enterpriseValue,sales) => enterpriseValue/sales),
  evToEBIT: metric("evToEBIT", ["enterpriseValue", "ebit"], (enterpriseValue,ebit) => enterpriseValue/ebit),
  earningsYield: metric("earningsYield", ["eps", "price"], (eps,price) => eps/price),
  dividendYield: metric("dividendYield", ["dividendPerShare", "price"], (dividendPerShare,price) => dividendPerShare/price),
  dividendPayoutRatio: metric("dividendPayoutRatio", ["dividends", "netIncome"], (dividends,netIncome) => dividends/netIncome),
  retentionRatio: metric("retentionRatio", ["dividends", "netIncome"], (dividends,netIncome) => 1-dividends/netIncome),
  basicEPS: metric("basicEPS", ["incomeAvailableToCommon", "weightedAverageShares"], (incomeAvailableToCommon,weightedAverageShares) => incomeAvailableToCommon/weightedAverageShares),
  bookValuePerShare: metric("bookValuePerShare", ["commonEquity", "commonShares"], (commonEquity,commonShares) => commonEquity/commonShares),
  pegRatio: metric("pegRatio", ["pe", "growthPercent"], (pe,growthPercent) => pe/growthPercent),
};
