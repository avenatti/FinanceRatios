/* FinanceRatios 2.0.0 | (c) 2015 Bernard Avenatti | MIT
 * Changelog 2.0.0: corrected legacy formulas, strict validation, expanded metrics, modular API.
 */
const {metric} = require("./core.cjs");
module.exports = {
  freeCashFlow: metric("freeCashFlow", ["operatingCashFlow", "capex"], (operatingCashFlow,capex) => operatingCashFlow-capex),
  freeCashFlowToFirm: metric("freeCashFlowToFirm", ["nopat", "depreciation", "capex", "increaseWorkingCapital"], (nopat,depreciation,capex,increaseWorkingCapital) => nopat+depreciation-capex-increaseWorkingCapital),
  freeCashFlowToEquity: metric("freeCashFlowToEquity", ["netIncome", "depreciation", "capex", "increaseWorkingCapital", "netBorrowing"], (netIncome,depreciation,capex,increaseWorkingCapital,netBorrowing) => netIncome+depreciation-capex-increaseWorkingCapital+netBorrowing),
  cashFlowMargin: metric("cashFlowMargin", ["operatingCashFlow", "sales"], (operatingCashFlow,sales) => operatingCashFlow/sales),
  cashFlowToDebt: metric("cashFlowToDebt", ["operatingCashFlow", "debt"], (operatingCashFlow,debt) => operatingCashFlow/debt),
  cashFlowToNetIncome: metric("cashFlowToNetIncome", ["operatingCashFlow", "netIncome"], (operatingCashFlow,netIncome) => operatingCashFlow/netIncome),
  capexCoverage: metric("capexCoverage", ["operatingCashFlow", "capex"], (operatingCashFlow,capex) => operatingCashFlow/capex),
  freeCashFlowYield: metric("freeCashFlowYield", ["freeCashFlow", "marketCap"], (freeCashFlow,marketCap) => freeCashFlow/marketCap),
  cashReturnOnAssets: metric("cashReturnOnAssets", ["operatingCashFlow", "assets"], (operatingCashFlow,assets) => operatingCashFlow/assets),
};
