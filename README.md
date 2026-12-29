# Coco Realty akiya

Website demo for Coco Realty Co., Ltd., Osaka: a search of real vacant houses in western Japan, a cost calculator and a leads page, in English, Japanese and Traditional Chinese. Built by Keres AI.

Live: https://keres-support.github.io/coco-realty-akiya-site/

Plain HTML, CSS and JavaScript. There is nothing to install.

| File | What it holds |
| --- | --- |
| `index.html`, `app.css` | Page and design |
| `content.js`, `zh.js` | Wording, contact details and settings |
| `houses.js` | Houses read from public akiya bank pages on December 25, 2026. Facts only, with links to the official listings. The site shows the 524 in western Japan; `WEST` in `content.js` sets the area |
| `leads.js` | The leads page, `#leads`: 61 houses that state size and age, with every cost, and a buyers list that starts empty |
| `services.js` | Paid help for buyers `#services`, investor leads preview `#investors`, and the page for owners `#owners` |
| `pay.js` | Video call, house report and repair management wording, plus the test checkout `#pay` |
| `engine.js` | Cost calculations |
| `app.js` | Search, calculator, quiz |

The New York site for the same client: https://github.com/keres-support/kawagishi-new-york-site

## Updating

After changing any `.js` or `.css` file, change `?v=1229c` in `index.html` to something new, or returning visitors may see old files for about ten minutes.

## Prices and services

Prices are in `OFFERS` in `content.js`, in yen. A service with a `yen` price gets an order button that opens the test checkout, `#pay`. A service left as `{}` says the price is confirmed first. All current prices are examples and are labeled that way on the site. Once Coco Realty agrees them, set `EXAMPLE_PRICES` to `false`.

To sell something new, follow the note at the top of `pay.js`.

The checkout is a test. It has no card fields, takes no money and sends nothing by itself. For real payments, replace the test button with a payment link from Coco Realty's own payment account.

## Before launch

- [ ] Confirm with Coco Realty which services it will offer, where, and at what price.
- [ ] Agree the real prices, then connect a real payment account. Add terms of sale and a refund policy first.
- [ ] Have a Japanese lawyer confirm the services can be charged on top of the agent fee.
- [ ] Before charging for investor leads, move the listings behind a login and a server. Today they are all in `houses.js`, which anyone can read. Also confirm the towns allow it.
- [ ] Refresh the houses. They may have sold since they were read.
- [ ] Have a licensed agent check the taxes and fees.
- [ ] Have a native speaker check the Traditional Chinese.
- [ ] Review the privacy note in the footer.
- [ ] Put the leads page (`#leads`) behind a login. Today anyone with the link can open it. Status, notes and buyers are saved only in the browser that enters them.
- [ ] Remove `<meta name="robots" content="noindex">` so search engines can list the site.

House pictures are AI-generated and labeled on the site. Town photos carry their own credits and licenses next to each picture.
