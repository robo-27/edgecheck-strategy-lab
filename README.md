# EdgeCheck — AI Strategy Lab

**Public demo:** https://edgecheck-strategy-lab.vercel.app

EdgeCheck is a free, evidence-aware reviewer for trading strategies across stocks, ETFs, currencies, commodities, crypto, derivatives, and other markets. Describe the rules in your own words, add trade evidence or a strategy screenshot, and receive a cautious verdict, unknowns, and practical ways to improve the testing process.

Evidence can be entered directly or attached from the user's device as multiple PDFs, TXT, CSV, Markdown, JSON, LOG, or image files. PDF text is extracted in the browser and every page is also rendered locally for visual review of charts and diagrams. The review shows an input-coverage line and a rule-by-rule readback so users can spot missing details.

## Run locally

1. Install Node.js 18.17 or newer.
2. Run `./start.sh` from this project folder (or run `npm start`).
3. Open http://localhost:3000.

The AI runs in each visitor's browser using WebLLM and WebGPU; no paid AI account or API key is required. A text review downloads the Qwen3 4B model (about 3.4 GB); an image review uses the Phi 3.5 Vision model (about 4.4 GB). The browser caches model files for later visits. A current WebGPU-compatible browser and an internet connection are required for the initial download. There is no character cap on the strategy or evidence fields; long text is reviewed in parts. Strategy descriptions, uploaded images, and journal data are processed in the browser and are not sent to an EdgeCheck server. The local trade journal is saved in browser local storage.

## What the review does

- Gives a conservative verdict: Promising, Mixed, High risk, or Insufficient evidence.
- Separates supplied evidence from unresolved questions.
- Suggests testable improvements, such as out-of-sample validation and accounting for fees and slippage.
- Accepts an optional strategy screenshot or chart image for local vision analysis.
- Accepts multiple evidence files and extracts text from PDFs locally; scanned pages are sent to the in-browser vision model as images.
- Lets users paste a copied image directly into the strategy box, choose an image file, or drag an image onto the box.
- Interprets common spelling mistakes and processes long descriptions in sections.
- Reports which evidence files/pages were processed and summarizes the rules it understood.
- Includes an illustrative Bitcoin breakout strategy and hypothetical paper trade that can be loaded into the form.
- Uses authenticity labels carefully: Unverified, Supported by supplied evidence, or Contradicted by supplied evidence. Text analysis alone cannot prove that a person or strategy is real or fake.

## Boundaries

The free-form instrument field accepts any market or company, but EdgeCheck does not connect to live prices, financial statements, filings, news, broker records, or external verification sources. The model reviews only the information the visitor supplies. Demo trades are illustrative sample data and can be reset from the sidebar. The dashboard's score is a simple heuristic, not a validated profitability measure, forecast, or investment recommendation. Users should not submit personal or account-identifying information.

## Implementation

- Single-page responsive dashboard with a trade journal, equity curve, and heuristic performance metrics.
- WebLLM runs Qwen3 4B text review and Phi 3.5 Vision image review in the browser through WebGPU.
- Mozilla PDF.js extracts PDF text and renders scanned pages locally before browser-side review.
- Vercel serves the static app; no server-side AI provider, secret key, paid inference API, or database is used.
- `server.js` provides the small local static-file server used by `npm start`.

## Future improvements

1. Add CSV import with timestamps, sides, quantities, entry/exit prices, fees, and planned risk.
2. Add clearly sourced market-data and company-fundamental integrations with timestamps and citations.
3. Separate in-sample, validation, and out-of-sample performance; include benchmarks and risk-normalized returns.
4. Add account access, rate limits, privacy controls, and robust model-output validation before introducing shared server-side data.
