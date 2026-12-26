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
