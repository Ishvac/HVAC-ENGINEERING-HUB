# Cooling Load Estimator (حاسبة أحمال التبريد)

Single-file Arabic (RTL) web calculator for a **preliminary** cooling-load estimate. Open `index.html` in any browser, no build step.

## Method
Sensible: people, lighting, equipment, wall and roof conduction (equivalent temperature difference), glass conduction, glass solar gain by orientation, fresh-air sensible load.
Latent: people, fresh-air moisture load. Total x (1 + safety margin).
Outputs: TR, kW, BTU/h, nearest standard split size, W/m2, m2/TR, supply airflow, load breakdown.

## Assumptions (all editable in the page)
- Cairo design conditions 37.8 C DB, humidity ratio about 8.1 g/kg (0.4% cooling, Cairo airport engineering weather data 1973-1996).
- Indoor 24 C, 50% RH.
- Fresh air per ASHRAE 62.1 (approximate reference values by space type).
- Wall/roof sun adders, glass solar gains, people gains and U-values are rough defaults.

## Limits
Not a certified load calculation. A licensed engineer must review the result before any purchase or installation. Do not use for fire systems, factories, or process loads.

## Check
Default example (40 m2 office, 4 people, 6 m2 west glass with blinds): 4,791 W = 1.36 TR = 16,350 BTU/h, suggests an 18,000 BTU/h unit.
