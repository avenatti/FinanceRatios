<p align="center">
  <img src="img/financeratio.png" width="800" alt="WitP Application Architecture and Data Flow">
</p>


# FinanceRatios.js

**Version 2.0.0 · MIT · Zero runtime dependencies**

A financial analysis library for Node.js and browsers, originally created by Bernard Avenatti in 2015.

## Quick start

Clone or download this repository. No installation is required for browser use. For Node, run `npm install` in the repository (no dependencies), or import the source directly. The package is not claimed to be published to npm.

```js
const fr = require('./src/index.cjs');
fr.currentRatio(200, 100); // 2
fr.profitMargin(20, 100); // 0.2 (20%)
```

```js
import fr, { ROE } from './src/index.mjs';
ROE(20, 100); // 0.2
```

```html
<script src="FinanceRatios.min.js"></script>
<script>console.log(fR.currentRatio(200, 100));</script>
```

Open `examples/calculator.html` locally for an interactive calculator. Run `npm run check` to rebuild and test. Node 18+ is supported by configuration; CI checks 18, 20 and 22.

## Conventions

All inputs are finite JavaScript numbers; numeric strings are rejected. Results are unrounded. Ratios and rates are decimal fractions unless noted (PEG growth input is percentage points, e.g. 10 for 10%). Currency amounts must use consistent units. Use average balance-sheet balances for period turnover and return metrics where available. Days default to 365; use a matching period length. Capex, interest expense and debt service are positive outflow amounts. Negative results can be mathematically valid but economically misleading (e.g. negative P/E). Undefined/nonfinite results throw RangeError; invalid argument types/counts throw TypeError. No investment advice or accounting-standard compliance is implied.

## Migration from 1.0.5

`fR` remains the browser global, with `FinanceRatios` as an additional name. `totalAssetsTurnover(sales, assets)` now performs its intended calculation; use `capitalIntensity(assets, sales)` for the old overwritten behavior. `totalDebtRatio` now uses parentheses correctly. Misspelled receivables names remain aliases. The unused prompt and alert flags and broken DOM constructor are removed; use the calculator or your own UI. `about()` returns metadata. The API is immutable.

## Formula reference

Arguments appear in call order. Formula notation uses JavaScript operators; `Math.pow(a,b)` means a raised to b. Examples are executable test fixtures.

### liquidity

| Function and arguments | Formula | Example result |
|---|---|---|
| `currentRatio(assets, liabilities)` | `assets/liabilities` | `currentRatio(200, 100)` ≈ 2 |
| `quickRatio(assets, inventory, liabilities)` | `(assets-inventory)/liabilities` | `quickRatio(200, 50, 100)` ≈ 1.5 |
| `cashRatio(cash, liabilities)` | `cash/liabilities` | `cashRatio(50, 100)` ≈ 0.5 |
| `workingCapital(assets, liabilities)` | `assets-liabilities` | `workingCapital(200, 100)` ≈ 100 |
| `operatingCashFlowRatio(cashFlow, liabilities)` | `cashFlow/liabilities` | `operatingCashFlowRatio(80, 100)` ≈ 0.8 |
| `defensiveInterval(liquidAssets, dailyExpenses)` | `liquidAssets/dailyExpenses` | `defensiveInterval(100, 5)` ≈ 20 |
| `netWorkingCapitalToAssets(workingCapital, assets)` | `workingCapital/assets` | `netWorkingCapitalToAssets(50, 200)` ≈ 0.25 |

### leverage

| Function and arguments | Formula | Example result |
|---|---|---|
| `totalDebtRatio(assets, equity)` | `(assets-equity)/assets` | `totalDebtRatio(200, 120)` ≈ 0.4 |
| `debtEquityRatio(debt, equity)` | `debt/equity` | `debtEquityRatio(80, 120)` ≈ 0.66666667 |
| `equityMultiplier(assets, equity)` | `assets/equity` | `equityMultiplier(200, 100)` ≈ 2 |
| `timesInterestEarnedRatio(ebit, interest)` | `ebit/interest` | `timesInterestEarnedRatio(60, 10)` ≈ 6 |
| `cashCoverageRatio(ebitda, interest)` | `ebitda/interest` | `cashCoverageRatio(80, 10)` ≈ 8 |
| `debtToCapital(debt, equity)` | `debt/(debt+equity)` | `debtToCapital(40, 60)` ≈ 0.4 |
| `equityRatio(equity, assets)` | `equity/assets` | `equityRatio(60, 100)` ≈ 0.6 |
| `netDebt(debt, cash)` | `debt-cash` | `netDebt(80, 20)` ≈ 60 |
| `netDebtToEBITDA(netDebt, ebitda)` | `netDebt/ebitda` | `netDebtToEBITDA(60, 30)` ≈ 2 |
| `debtServiceCoverage(cashAvailable, debtService)` | `cashAvailable/debtService` | `debtServiceCoverage(120, 80)` ≈ 1.5 |
| `longTermDebtToCapital(longTermDebt, equity)` | `longTermDebt/(longTermDebt+equity)` | `longTermDebtToCapital(30, 70)` ≈ 0.3 |

### efficiency

| Function and arguments | Formula | Example result |
|---|---|---|
| `inventoryTurnover(cogs, inventory)` | `cogs/inventory` | `inventoryTurnover(300, 60)` ≈ 5 |
| `daysSalesInInventory(turnover, days=365)` | `days/turnover` | `daysSalesInInventory(5)` ≈ 73 |
| `receivablesTurnover(creditSales, receivables)` | `creditSales/receivables` | `receivablesTurnover(400, 100)` ≈ 4 |
| `daysSalesInReceivables(turnover, days=365)` | `days/turnover` | `daysSalesInReceivables(5)` ≈ 73 |
| `totalAssetsTurnover(sales, assets)` | `sales/assets` | `totalAssetsTurnover(300, 100)` ≈ 3 |
| `capitalIntensity(assets, sales)` | `assets/sales` | `capitalIntensity(100, 200)` ≈ 0.5 |
| `payablesTurnover(creditPurchases, payables)` | `creditPurchases/payables` | `payablesTurnover(200, 50)` ≈ 4 |
| `daysPayablesOutstanding(turnover, days=365)` | `days/turnover` | `daysPayablesOutstanding(5)` ≈ 73 |
| `cashConversionCycle(inventoryDays, receivableDays, payableDays)` | `inventoryDays+receivableDays-payableDays` | `cashConversionCycle(40, 30, 20)` ≈ 50 |
| `operatingCycle(inventoryDays, receivableDays)` | `inventoryDays+receivableDays` | `operatingCycle(40, 30)` ≈ 70 |
| `fixedAssetTurnover(sales, fixedAssets)` | `sales/fixedAssets` | `fixedAssetTurnover(200, 50)` ≈ 4 |
| `workingCapitalTurnover(sales, workingCapital)` | `sales/workingCapital` | `workingCapitalTurnover(200, 50)` ≈ 4 |

### profitability

| Function and arguments | Formula | Example result |
|---|---|---|
| `profitMargin(netIncome, sales)` | `netIncome/sales` | `profitMargin(20, 100)` ≈ 0.2 |
| `ROA(netIncome, assets)` | `netIncome/assets` | `ROA(20, 200)` ≈ 0.1 |
| `ROE(netIncome, equity)` | `netIncome/equity` | `ROE(20, 100)` ≈ 0.2 |
| `grossProfit(sales, cogs)` | `sales-cogs` | `grossProfit(100, 60)` ≈ 40 |
| `grossMargin(sales, cogs)` | `(sales-cogs)/sales` | `grossMargin(100, 60)` ≈ 0.4 |
| `operatingMargin(ebit, sales)` | `ebit/sales` | `operatingMargin(20, 100)` ≈ 0.2 |
| `ebitdaMargin(ebitda, sales)` | `ebitda/sales` | `ebitdaMargin(30, 100)` ≈ 0.3 |
| `returnOnCapitalEmployed(ebit, capitalEmployed)` | `ebit/capitalEmployed` | `returnOnCapitalEmployed(20, 100)` ≈ 0.2 |
| `returnOnInvestedCapital(nopat, investedCapital)` | `nopat/investedCapital` | `returnOnInvestedCapital(15, 100)` ≈ 0.15 |
| `nopat(ebit, taxRate)` | `ebit*(1-taxRate)` | `nopat(100, 0.25)` ≈ 75 |
| `dupontROE(margin, assetTurnover, equityMultiplier)` | `margin*assetTurnover*equityMultiplier` | `dupontROE(0.1, 2, 3)` ≈ 0.6 |
| `dupontROE5(taxBurden, interestBurden, ebitMargin, assetTurnover, equityMultiplier)` | `taxBurden*interestBurden*ebitMargin*assetTurnover*equityMultiplier` | `dupontROE5(0.8, 0.5, 0.2, 2, 2)` ≈ 0.32 |

### valuation

| Function and arguments | Formula | Example result |
|---|---|---|
| `priceEarningsRatio(price, eps)` | `price/eps` | `priceEarningsRatio(20, 2)` ≈ 10 |
| `marketToBookRatio(price, bookValuePerShare)` | `price/bookValuePerShare` | `marketToBookRatio(20, 10)` ≈ 2 |
| `eVMultiple(enterpriseValue, ebitda)` | `enterpriseValue/ebitda` | `eVMultiple(200, 20)` ≈ 10 |
| `marketCapitalization(price, shares)` | `price*shares` | `marketCapitalization(20, 10)` ≈ 200 |
| `enterpriseValue(marketCap, debt, preferredStock, minorityInterest, cash)` | `marketCap+debt+preferredStock+minorityInterest-cash` | `enterpriseValue(100, 30, 10, 5, 20)` ≈ 125 |
| `priceToSales(marketCap, sales)` | `marketCap/sales` | `priceToSales(200, 100)` ≈ 2 |
| `priceToCashFlow(marketCap, cashFlow)` | `marketCap/cashFlow` | `priceToCashFlow(200, 20)` ≈ 10 |
| `priceToFreeCashFlow(marketCap, freeCashFlow)` | `marketCap/freeCashFlow` | `priceToFreeCashFlow(200, 20)` ≈ 10 |
| `evToSales(enterpriseValue, sales)` | `enterpriseValue/sales` | `evToSales(200, 100)` ≈ 2 |
| `evToEBIT(enterpriseValue, ebit)` | `enterpriseValue/ebit` | `evToEBIT(200, 20)` ≈ 10 |
| `earningsYield(eps, price)` | `eps/price` | `earningsYield(2, 20)` ≈ 0.1 |
| `dividendYield(dividendPerShare, price)` | `dividendPerShare/price` | `dividendYield(2, 20)` ≈ 0.1 |
| `dividendPayoutRatio(dividends, netIncome)` | `dividends/netIncome` | `dividendPayoutRatio(10, 20)` ≈ 0.5 |
| `retentionRatio(dividends, netIncome)` | `1-dividends/netIncome` | `retentionRatio(10, 20)` ≈ 0.5 |
| `basicEPS(incomeAvailableToCommon, weightedAverageShares)` | `incomeAvailableToCommon/weightedAverageShares` | `basicEPS(100, 20)` ≈ 5 |
| `bookValuePerShare(commonEquity, commonShares)` | `commonEquity/commonShares` | `bookValuePerShare(100, 20)` ≈ 5 |
| `pegRatio(pe, growthPercent)` | `pe/growthPercent` | `pegRatio(20, 10)` ≈ 2 |

### cashflow

| Function and arguments | Formula | Example result |
|---|---|---|
| `freeCashFlow(operatingCashFlow, capex)` | `operatingCashFlow-capex` | `freeCashFlow(100, 30)` ≈ 70 |
| `freeCashFlowToFirm(nopat, depreciation, capex, increaseWorkingCapital)` | `nopat+depreciation-capex-increaseWorkingCapital` | `freeCashFlowToFirm(100, 20, 30, 10)` ≈ 80 |
| `freeCashFlowToEquity(netIncome, depreciation, capex, increaseWorkingCapital, netBorrowing)` | `netIncome+depreciation-capex-increaseWorkingCapital+netBorrowing` | `freeCashFlowToEquity(100, 20, 30, 10, 5)` ≈ 85 |
| `cashFlowMargin(operatingCashFlow, sales)` | `operatingCashFlow/sales` | `cashFlowMargin(20, 100)` ≈ 0.2 |
| `cashFlowToDebt(operatingCashFlow, debt)` | `operatingCashFlow/debt` | `cashFlowToDebt(20, 100)` ≈ 0.2 |
| `cashFlowToNetIncome(operatingCashFlow, netIncome)` | `operatingCashFlow/netIncome` | `cashFlowToNetIncome(30, 20)` ≈ 1.5 |
| `capexCoverage(operatingCashFlow, capex)` | `operatingCashFlow/capex` | `capexCoverage(60, 30)` ≈ 2 |
| `freeCashFlowYield(freeCashFlow, marketCap)` | `freeCashFlow/marketCap` | `freeCashFlowYield(20, 200)` ≈ 0.1 |
| `cashReturnOnAssets(operatingCashFlow, assets)` | `operatingCashFlow/assets` | `cashReturnOnAssets(20, 200)` ≈ 0.1 |

### growth

| Function and arguments | Formula | Example result |
|---|---|---|
| `growthRate(current, prior)` | `(current-prior)/prior` | `growthRate(120, 100)` ≈ 0.2 |
| `compoundAnnualGrowthRate(ending, beginning, years)` | `Math.pow(ending/beginning,1/years)-1` | `compoundAnnualGrowthRate(121, 100, 2)` ≈ 0.1 |
| `sustainableGrowthRate(roe, retention)` | `roe*retention/(1-roe*retention)` | `sustainableGrowthRate(0.2, 0.5)` ≈ 0.11111111 |
| `internalGrowthRate(roa, retention)` | `roa*retention/(1-roa*retention)` | `internalGrowthRate(0.2, 0.5)` ≈ 0.11111111 |
| `simpleReturn(ending, beginning, income)` | `(ending-beginning+income)/beginning` | `simpleReturn(110, 100, 5)` ≈ 0.15 |
| `annualizedReturn(totalReturn, years)` | `Math.pow(1+totalReturn,1/years)-1` | `annualizedReturn(0.21, 2)` ≈ 0.1 |

### financialMath

| Function and arguments | Formula | Example result |
|---|---|---|
| `futureValue(principal, rate, periods)` | `principal*Math.pow(1+rate,periods)` | `futureValue(100, 0.1, 2)` ≈ 121 |
| `presentValue(future, rate, periods)` | `future/Math.pow(1+rate,periods)` | `presentValue(121, 0.1, 2)` ≈ 100 |
| `realReturn(nominal, inflation)` | `(1+nominal)/(1+inflation)-1` | `realReturn(0.1, 0.05)` ≈ 0.047619048 |
| `weightedAverageCostOfCapital(equityWeight, debtWeight, costEquity, costDebt, taxRate)` | `equityWeight*costEquity+debtWeight*costDebt*(1-taxRate)` | `weightedAverageCostOfCapital(0.6, 0.4, 0.1, 0.05, 0.25)` ≈ 0.075 |
| `capm(riskFree, beta, marketReturn)` | `riskFree+beta*(marketReturn-riskFree)` | `capm(0.02, 1.5, 0.08)` ≈ 0.11 |
| `breakEvenUnits(fixedCosts, price, variableCost)` | `fixedCosts/(price-variableCost)` | `breakEvenUnits(100, 10, 5)` ≈ 20 |
| `contributionMargin(sales, variableCosts)` | `(sales-variableCosts)/sales` | `contributionMargin(100, 60)` ≈ 0.4 |
| `interestExpense(principal, rate)` | `principal*rate` | `interestExpense(100, 0.05)` ≈ 5 |

### distress

| Function and arguments | Formula | Example result |
|---|---|---|
| `altmanZScore(workingCapitalToAssets, retainedEarningsToAssets, ebitToAssets, marketEquityToLiabilities, salesToAssets)` | `1.2*workingCapitalToAssets+1.4*retainedEarningsToAssets+3.3*ebitToAssets+0.6*marketEquityToLiabilities+salesToAssets` | `altmanZScore(0.2, 0.3, 0.1, 1, 1)` ≈ 2.59 |
| `altmanZPrime(workingCapitalToAssets, retainedEarningsToAssets, ebitToAssets, bookEquityToLiabilities, salesToAssets)` | `0.717*workingCapitalToAssets+0.847*retainedEarningsToAssets+3.107*ebitToAssets+0.420*bookEquityToLiabilities+0.998*salesToAssets` | `altmanZPrime(0.2, 0.3, 0.1, 1, 1)` ≈ 2.1262 |
| `altmanZDoublePrime(workingCapitalToAssets, retainedEarningsToAssets, ebitToAssets, bookEquityToLiabilities)` | `6.56*workingCapitalToAssets+3.26*retainedEarningsToAssets+6.72*ebitToAssets+1.05*bookEquityToLiabilities` | `altmanZDoublePrime(0.2, 0.3, 0.1, 1)` ≈ 4.012 |

### Interpretation notes

- Total debt ratio uses assets minus equity (total liabilities); other debt metrics use the debt definition supplied by the caller.
- Altman Z is the original public manufacturing model; Z-prime is for private manufacturing and Z-double-prime is the four-factor nonmanufacturing variant without an emerging-market constant. Do not apply a single cutoff across models or treat scores as bankruptcy predictions.
- Sustainable/internal growth use the end-of-period equity/assets convention; the simpler ROE × retention convention is not interchangeable.
- Cash coverage uses EBITDA divided by interest; debt service coverage uses caller-defined cash available for debt service.
- WACC assumes caller supplies appropriate market-value weights summing to one. No automatic normalization is performed.

## Aliases

- `recievablesTurnover` → `receivablesTurnover`
- `daysSalesInRecievables` → `daysSalesInReceivables`
- `returnOnAssets` → `ROA`
- `returnOnEquity` → `ROE`
- `evToEBITDA` → `eVMultiple`
- `netProfitMargin` → `profitMargin`

## License

MIT; see LICENSE.
