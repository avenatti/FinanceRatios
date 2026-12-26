/* FinanceRatios 2.0.0 | (c) 2015 Bernard Avenatti | MIT
 * Changelog 2.0.0: corrected legacy formulas, strict validation, expanded metrics, modular API.
 */
const {metric} = require("./core.cjs");
module.exports = {
  altmanZScore: metric("altmanZScore", ["workingCapitalToAssets", "retainedEarningsToAssets", "ebitToAssets", "marketEquityToLiabilities", "salesToAssets"], (workingCapitalToAssets,retainedEarningsToAssets,ebitToAssets,marketEquityToLiabilities,salesToAssets) => 1.2*workingCapitalToAssets+1.4*retainedEarningsToAssets+3.3*ebitToAssets+0.6*marketEquityToLiabilities+salesToAssets),
  altmanZPrime: metric("altmanZPrime", ["workingCapitalToAssets", "retainedEarningsToAssets", "ebitToAssets", "bookEquityToLiabilities", "salesToAssets"], (workingCapitalToAssets,retainedEarningsToAssets,ebitToAssets,bookEquityToLiabilities,salesToAssets) => 0.717*workingCapitalToAssets+0.847*retainedEarningsToAssets+3.107*ebitToAssets+0.420*bookEquityToLiabilities+0.998*salesToAssets),
  altmanZDoublePrime: metric("altmanZDoublePrime", ["workingCapitalToAssets", "retainedEarningsToAssets", "ebitToAssets", "bookEquityToLiabilities"], (workingCapitalToAssets,retainedEarningsToAssets,ebitToAssets,bookEquityToLiabilities) => 6.56*workingCapitalToAssets+3.26*retainedEarningsToAssets+6.72*ebitToAssets+1.05*bookEquityToLiabilities),
};
