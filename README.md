# Coco Realty akiya

Website demo for Coco Realty Co., Ltd., Osaka: a search of real vacant houses in Japan and a cost calculator, in English, Japanese and Traditional Chinese. Built by Keres AI.

Live: https://keres-support.github.io/coco-realty-akiya-site/

Plain HTML, CSS and JavaScript. There is nothing to install.

| File | What it holds |
| --- | --- |
| `index.html`, `app.css` | Page and design |
| `content.js`, `zh.js` | Wording, contact details and settings |
| `houses.js` | 705 houses read from public akiya bank pages on December 25, 2026. Facts only, with links to the official listings |
| `engine.js` | Cost calculations |
| `app.js` | Search, calculator, quiz |

The New York site for the same client: https://github.com/keres-support/kawagishi-new-york-site

## Before launch

- [ ] Refresh the houses. They may have sold since they were read.
- [ ] Have a licensed agent check the taxes and fees.
- [ ] Have a native speaker check the Traditional Chinese.
- [ ] Review the privacy note in the footer.
- [ ] Remove or lock the agent view (`#partner`), which shows invented people.
- [ ] Remove `<meta name="robots" content="noindex">` so search engines can list the site.

House pictures are AI-generated and labeled on the site. Town photos carry their own credits and licenses next to each picture.
