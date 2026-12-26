/* FinanceRatios 2.0.0 | (c) 2015 Bernard Avenatti | MIT
 * Changelog 2.0.0: corrected legacy formulas, strict validation, expanded metrics, modular API.
 */
const {metric} = require("./core.cjs");
module.exports = {
  currentRatio: metric("currentRatio", ["assets", "liabilities"], (assets,liabilities) => assets/liabilities),
  quickRatio: metric("quickRatio", ["assets", "inventory", "liabilities"], (assets,inventory,liabilities) => (assets-inventory)/liabilities),
  cashRatio: metric("cashRatio", ["cash", "liabilities"], (cash,liabilities) => cash/liabilities),
  workingCapital: metric("workingCapital", ["assets", "liabilities"], (assets,liabilities) => assets-liabilities),
  operatingCashFlowRatio: metric("operatingCashFlowRatio", ["cashFlow", "liabilities"], (cashFlow,liabilities) => cashFlow/liabilities),
  defensiveInterval: metric("defensiveInterval", ["liquidAssets", "dailyExpenses"], (liquidAssets,dailyExpenses) => liquidAssets/dailyExpenses),
  netWorkingCapitalToAssets: metric("netWorkingCapitalToAssets", ["workingCapital", "assets"], (workingCapital,assets) => workingCapital/assets),
};
