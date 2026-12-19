# Regional compliance and locale

Ask per project which jurisdictions and markets apply (the profile may list usual ones). Walk only the relevant items: show them as one table with a proposed decision and reason per row, and let the user confirm it or name the rows to change. Laws, rates and thresholds change: verify each with web search at plan time, record the source and date, and never state them from memory. This is planning input, not legal advice; flag items that need a lawyer or accountant.

## Common items
1. **Personal data law:** which law applies (for example GDPR in the EU/EEA, UK GDPR, KVKK in Türkiye, CCPA/CPRA in California, LGPD in Brazil, PIPEDA in Canada). Legal basis, privacy notice, consent where needed, retention and deletion, data subject requests, registration duties, cross-border transfer (hosting and third-party APIs abroad), breach notification, processor agreements.
2. **Data residency:** must data stay in a country or region (sector rules, client contract)?
3. **Invoicing and tax:** e-invoicing mandates, invoice numbering and archiving, VAT or sales tax rates per item, rounding rules. Money as integer minor units.
4. **Payroll and labor (if staff, salary, leave):** minimum wage and contribution figures change during the year; store them as dated settings, never constants. Reference cases from a verified source.
5. **Marketing and messaging:** consent and opt-out rules for email and SMS, national registries where they exist, cookie consent for web.
6. **E-commerce and payments:** distance-selling contracts, pre-contract information, withdrawal and returns, strong customer authentication; card data only through provider tokenization.
7. **Accessibility law:** public-sector or market rules (for example the European Accessibility Act) that make accessibility a requirement.
8. **Identity numbers and official portals:** validating national IDs (store only if essential), automating government portals only through official APIs; signatures, e-signature and SMS codes stay human-only.

## Locale pitfalls
- Case mapping and sorting per locale (for example Turkish dotted and dotless i): use locale-aware APIs, never plain upper or lower case for comparisons.
- Number, currency and date formats through the platform's locale APIs.
- Time zones and daylight saving; store UTC, display local.
- Search normalization for diacritics.
- Right-to-left languages if the market needs them.

Record each applied item in PLAN.md (decisions or checklist rows) with the source and date checked.
