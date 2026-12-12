# Digital Construction & Real Estate Company

Zanzibar-first property and construction MVP for buying homes, finding land, renting, financing and requesting a custom build.

## Run locally

```bash
cd /home/haji/Desktop/Ecom
python3 -m http.server 8000
```

Open `http://localhost:8000` in a browser.

## Included flows

- 10 Zanzibar homes, 10 plots and 10 rentals with full detail modals.
- Finance homes with deposit, monthly estimate and early-settlement discount calculator.
- Guided build order wizard for bedrooms, area, kitchen, finish and Zanzibar location.
- Live build-time and starting-budget estimate.
- Account creation, shortlist, reservation and payment-method demo flows.
- Zanzibar legal support form and general legal facts with official reference links.
- Scrollable detail modals with browser Back support.
- Responsive desktop, tablet and mobile layouts.

## Prototype storage

Requests, accounts, saved properties, payments, legal enquiries and build orders are stored in browser `localStorage`. Replace these handlers with a backend/API and connect a real payment gateway before production.
