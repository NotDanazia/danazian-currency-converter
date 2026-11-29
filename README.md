# Central Bank of Danazia — Currency Converter

A responsive, English-language currency converter designed for GitHub Pages.

## Currency definition

- Currency name: **Danazian Rifta**
- Currency code used by this project: **DNR**
- Currency symbol: **R**
- Fixed reference: **1 CAD = 95 DNR**

**Important:** DNR is a fictional code created for the Danazian worldbuilding project. It is not an officially assigned ISO 4217 currency code.

## Exchange-rate method

The converter uses CAD as its anchor:

- DNR is converted to CAD using the fixed reference of 95 DNR per CAD.
- Other currencies are converted using the latest rates returned by the Frankfurter API.
- Conversions between two foreign currencies are calculated through CAD.

The API is accessed from the visitor's browser. An internet connection is required. The displayed rates are indicative reference rates, not guaranteed bank, card, cash-exchange, or transaction rates.

API: https://api.frankfurter.dev/

## Publish with GitHub Pages

1. Create a new repository on GitHub, for example `danazian-currency-converter`.
2. Upload `index.html`, `styles.css`, `script.js`, and `README.md` to the repository's root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and the `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish the site. GitHub will show its public URL in the Pages settings.

## Customize the reference rate

Open `script.js` and change:

```js
const DNR_PER_CAD = 95;
```

For example, setting it to `100` makes the reference rate 1 CAD = 100 DNR.
