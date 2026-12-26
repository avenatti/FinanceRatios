/* FinanceRatios 2.0.0 | (c) 2015 Bernard Avenatti | MIT */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.FinanceRatios=root.fR=factory();})(typeof globalThis!=='undefined'?globalThis:this,function(){const modules={"./cashflow.cjs": function(module,exports,require){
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

},
"./core.cjs": function(module,exports,require){
/* FinanceRatios 2.0.0 | (c) 2015 Bernard Avenatti | MIT
 * Changelog 2.0.0: corrected legacy formulas, strict validation, expanded metrics, modular API.
 */
"use strict";
function metric(name, parameters, calculate) {
  return function (...values) {
    const required = parameters.filter(p => !p.includes('=' )).length;
    if (values.length < required || values.length > parameters.length) throw new TypeError(`${name}: expected ${required}–${parameters.length} arguments`);
    for (let i=0;i<parameters.length;i++) {
      const [key, fallback] = parameters[i].split('=');
      if (values[i] === undefined && fallback !== undefined) values[i] = Number(fallback);
      if (typeof values[i] !== 'number' || !Number.isFinite(values[i])) throw new TypeError(`${name}: ${key} must be a finite number`);
      if (['years','days'].includes(key) && values[i] <= 0) throw new RangeError(`${name}: ${key} must be positive`);
      if (key === 'periods' && values[i] < 0) throw new RangeError(`${name}: periods must be nonnegative`);
      if (key === 'taxRate' && (values[i]<0 || values[i]>1)) throw new RangeError(`${name}: taxRate must be between 0 and 1`);
    }
    if (name === 'compoundAnnualGrowthRate' && (values[0]<0 || values[1]<=0)) throw new RangeError('CAGR requires nonnegative ending and positive beginning values');
    if (name === 'annualizedReturn' && values[0]<-1) throw new RangeError('Total return cannot be below -1');
    if (['futureValue','presentValue'].includes(name) && values[1]<=-1) throw new RangeError('Rate must exceed -1');
    const result = calculate(...values);
    if (!Number.isFinite(result)) throw new RangeError(`${name}: undefined or non-finite result`);
    return result;
  };
}
module.exports = {metric};

},
"./distress.cjs": function(module,exports,require){
/* FinanceRatios 2.0.0 | (c) 2015 Bernard Avenatti | MIT
 * Changelog 2.0.0: corrected legacy formulas, strict validation, expanded metrics, modular API.
 */
const {metric} = require("./core.cjs");
module.exports = {
  altmanZScore: metric("altmanZScore", ["workingCapitalToAssets", "retainedEarningsToAssets", "ebitToAssets", "marketEquityToLiabilities", "salesToAssets"], (workingCapitalToAssets,retainedEarningsToAssets,ebitToAssets,marketEquityToLiabilities,salesToAssets) => 1.2*workingCapitalToAssets+1.4*retainedEarningsToAssets+3.3*ebitToAssets+0.6*marketEquityToLiabilities+salesToAssets),
  altmanZPrime: metric("altmanZPrime", ["workingCapitalToAssets", "retainedEarningsToAssets", "ebitToAssets", "bookEquityToLiabilities", "salesToAssets"], (workingCapitalToAssets,retainedEarningsToAssets,ebitToAssets,bookEquityToLiabilities,salesToAssets) => 0.717*workingCapitalToAssets+0.847*retainedEarningsToAssets+3.107*ebitToAssets+0.420*bookEquityToLiabilities+0.998*salesToAssets),
  altmanZDoublePrime: metric("altmanZDoublePrime", ["workingCapitalToAssets", "retainedEarningsToAssets", "ebitToAssets", "bookEquityToLiabilities"], (workingCapitalToAssets,retainedEarningsToAssets,ebitToAssets,bookEquityToLiabilities) => 6.56*workingCapitalToAssets+3.26*retainedEarningsToAssets+6.72*ebitToAssets+1.05*bookEquityToLiabilities),
};

},
"./efficiency.cjs": function(module,exports,require){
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

},
"./financialMath.cjs": function(module,exports,require){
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

},
"./growth.cjs": function(module,exports,require){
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

},
"./index.cjs": function(module,exports,require){
/* FinanceRatios 2.0.0 | (c) 2015 Bernard Avenatti | MIT
 * Changelog 2.0.0: corrected legacy formulas, strict validation, expanded metrics, modular API.
 */
const api = Object.assign({}, require("./liquidity.cjs"), require("./leverage.cjs"), require("./efficiency.cjs"), require("./profitability.cjs"), require("./valuation.cjs"), require("./cashflow.cjs"), require("./growth.cjs"), require("./financialMath.cjs"), require("./distress.cjs"));
api.recievablesTurnover = api.receivablesTurnover;
api.daysSalesInRecievables = api.daysSalesInReceivables;
api.returnOnAssets = api.ROA;
api.returnOnEquity = api.ROE;
api.evToEBITDA = api.eVMultiple;
api.netProfitMargin = api.profitMargin;
api.version = "2.0.0";
api.about = () => ({Version: api.version, Author: "Bernard Avenatti", License: "MIT", Created: "2015-01-02"});
module.exports = Object.freeze(api);

},
"./leverage.cjs": function(module,exports,require){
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

},
"./liquidity.cjs": function(module,exports,require){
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

},
"./profitability.cjs": function(module,exports,require){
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

},
"./valuation.cjs": function(module,exports,require){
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

}};const cache={};function require(id){if(!cache[id]){const m=cache[id]={exports:{}};modules[id](m,m.exports,require);}return cache[id].exports;}return require('./index.cjs');});
