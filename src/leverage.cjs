/* FinanceRatios 2.0.0 | (c) 2015 Bernard Avenatti | MIT
 * Changelog 2.0.0: corrected legacy formulas, strict validation, expanded metrics, modular API.
 */
const {metric} = require("./core.cjs");
module.exports = {
  totalDebtRatio: metric("totalDebtRatio", ["assets", "equity"], (assets,equity) => (assets-equity)/assets),
  debtEquityRatio: metric("debtEquityRatio", ["debt", "equity"], (debt,equity) => debt/equity),
  equityMultiplier: metric("equityMultiplier", ["assets", "equity"], (assets,equity) => assets/equity),
  timesInterestEarnedRatio: metric("timesInterestEarnedRatio", ["ebit", "interest"], (ebit,interest) => ebit/interest),
  cashCoverageRatio: metric("cashCoverageRatio", ["ebitda", "interest"], (ebitda,interest) => ebitda/interest),
  debtToCapital: metric("debtToCapital", ["debt", "equity"], (debt,equity) => debt/(debt+equity)),
  equityRatio: metric("equityRatio", ["equity", "assets"], (equity,assets) => equity/assets),
  netDebt: metric("netDebt", ["debt", "cash"], (debt,cash) => debt-cash),
  netDebtToEBITDA: metric("netDebtToEBITDA", ["netDebt", "ebitda"], (netDebt,ebitda) => netDebt/ebitda),
  debtServiceCoverage: metric("debtServiceCoverage", ["cashAvailable", "debtService"], (cashAvailable,debtService) => cashAvailable/debtService),
  longTermDebtToCapital: metric("longTermDebtToCapital", ["longTermDebt", "equity"], (longTermDebt,equity) => longTermDebt/(longTermDebt+equity)),
};
