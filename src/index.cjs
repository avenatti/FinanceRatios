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
