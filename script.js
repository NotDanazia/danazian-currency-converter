const API_BASE = "https://api.frankfurter.dev/v1";
const DNR_PER_CAD = 95;

const amountInput = document.getElementById("amount");
const fromSelect = document.getElementById("fromCurrency");
const toSelect = document.getElementById("toCurrency");
const resultOutput = document.getElementById("result");
const resultCode = document.getElementById("resultCode");
const resultName = document.getElementById("resultName");
const rateText = document.getElementById("rateText");
const rateDate = document.getElementById("rateDate");
const message = document.getElementById("message");

let currencyNames = { CAD: "Canadian Dollar" };
let latestRates = null;
let latestRateDate = null;

document.getElementById("year").textContent = new Date().getFullYear();

function formatNumber(value, maximumFractionDigits = 2) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits,
    minimumFractionDigits: 2
  }).format(value);
}

function currencyName(code) {
  if (code === "DNR") return "Danazian Rifta";
  return currencyNames[code] || code;
}

function setMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle("error", isError);
}

async function loadCurrencies() {
  const response = await fetch(`${API_BASE}/currencies`);
  if (!response.ok) throw new Error("The currency list could not be loaded.");
  const names = await response.json();
  currencyNames = { ...names, DNR: "Danazian Rifta" };

  const codes = Object.keys(names).sort();
  const options = [
    ["DNR", "DNR — Danazian Rifta"],
    ...codes.map(code => [code, `${code} — ${names[code]}`])
  ];

  fromSelect.replaceChildren();
  toSelect.replaceChildren();
  for (const [code, label] of options) {
    fromSelect.add(new Option(label, code));
    toSelect.add(new Option(label, code));
  }
  fromSelect.value = "DNR";
  toSelect.value = "CAD";
}

async function loadRates() {
  // CAD is the anchor currency for the fictional DNR reference rate.
  const response = await fetch(`${API_BASE}/latest?base=CAD`);
  if (!response.ok) throw new Error("Current exchange rates are temporarily unavailable.");
  const data = await response.json();
  latestRates = { ...data.rates, CAD: 1 };
  latestRateDate = data.date;
}

function amountInCad(amount, code) {
  if (code === "DNR") return amount / DNR_PER_CAD;
  const cadPerUnit = 1 / latestRates[code];
  return amount * cadPerUnit;
}

function convertCadTo(amountCad, code) {
  if (code === "DNR") return amountCad * DNR_PER_CAD;
  return amountCad * latestRates[code];
}

function convert() {
  if (!latestRates) return;
  const amount = Number(amountInput.value);
  const from = fromSelect.value;
  const to = toSelect.value;

  if (!Number.isFinite(amount) || amount < 0) {
    resultOutput.textContent = "—";
    setMessage("Please enter a valid non-negative amount.", true);
    return;
  }

  const cadValue = amountInCad(amount, from);
  const converted = convertCadTo(cadValue, to);

  resultOutput.textContent = formatNumber(converted, 2);
  resultCode.textContent = to;
  resultName.textContent = currencyName(to);

  const oneUnitInCad = amountInCad(1, from);
  const oneUnitInTarget = convertCadTo(oneUnitInCad, to);
  rateText.textContent = `1 ${from} = ${formatNumber(oneUnitInTarget, 6)} ${to}`;
  rateDate.textContent = latestRateDate || "Unavailable";

  setMessage("Rates are indicative reference rates and may differ from rates offered by financial institutions.");
}

document.getElementById("swapButton").addEventListener("click", () => {
  const previousFrom = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = previousFrom;
  convert();
});

amountInput.addEventListener("input", convert);
fromSelect.addEventListener("change", convert);
toSelect.addEventListener("change", convert);

async function initialize() {
  try {
    setMessage("Loading international currency data…");
    await loadCurrencies();
    await loadRates();
    convert();
  } catch (error) {
    setMessage(`${error.message} Please check your internet connection and reload the page.`, true);
    rateDate.textContent = "Unavailable";
  }
}

initialize();
