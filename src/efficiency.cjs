/* FinanceRatios 2.0.0 | (c) 2015 Bernard Avenatti | MIT
 * Changelog 2.0.0: corrected legacy formulas, strict validation, expanded metrics, modular API.
 */
const {metric} = require("./core.cjs");
module.exports = {
  inventoryTurnover: metric("inventoryTurnover", ["cogs", "inventory"], (cogs,inventory) => cogs/inventory),
  daysSalesInInventory: metric("daysSalesInInventory", ["turnover", "days=365"], (turnover,days=365) => days/turnover),
  receivablesTurnover: metric("receivablesTurnover", ["creditSales", "receivables"], (creditSales,receivables) => creditSales/receivables),
  daysSalesInReceivables: metric("daysSalesInReceivables", ["turnover", "days=365"], (turnover,days=365) => days/turnover),
  totalAssetsTurnover: metric("totalAssetsTurnover", ["sales", "assets"], (sales,assets) => sales/assets),
  capitalIntensity: metric("capitalIntensity", ["assets", "sales"], (assets,sales) => assets/sales),
  payablesTurnover: metric("payablesTurnover", ["creditPurchases", "payables"], (creditPurchases,payables) => creditPurchases/payables),
  daysPayablesOutstanding: metric("daysPayablesOutstanding", ["turnover", "days=365"], (turnover,days=365) => days/turnover),
  cashConversionCycle: metric("cashConversionCycle", ["inventoryDays", "receivableDays", "payableDays"], (inventoryDays,receivableDays,payableDays) => inventoryDays+receivableDays-payableDays),
  operatingCycle: metric("operatingCycle", ["inventoryDays", "receivableDays"], (inventoryDays,receivableDays) => inventoryDays+receivableDays),
  fixedAssetTurnover: metric("fixedAssetTurnover", ["sales", "fixedAssets"], (sales,fixedAssets) => sales/fixedAssets),
  workingCapitalTurnover: metric("workingCapitalTurnover", ["sales", "workingCapital"], (sales,workingCapital) => sales/workingCapital),
};
