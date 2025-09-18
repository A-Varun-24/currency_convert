const fromCurrency = document.getElementById('fromCurrency');
const toCurrency = document.getElementById('toCurrency');
const amountInput = document.getElementById('amount');
const resultDiv = document.getElementById('result');
const errorDiv = document.getElementById('error');

// Static exchange rates (base USD)
const staticRates = {
    "USD": 1,
    "EUR": 0.85,
    "GBP": 0.73,
    "JPY": 110,
    "AUD": 1.35,
    "CAD": 1.25,
    "CHF": 0.92,
    "CNY": 6.45,
    "INR": 74,
    "RUB": 75,
    "BRL": 5.2,
    "ZAR": 14.5,
    "MXN": 20,
    "SGD": 1.35,
    "HKD": 7.8,
    "KRW": 1180,
    "TRY": 8.5,
    "NOK": 8.6,
    "SEK": 8.7,
    "NZD": 1.4
};

// Mapping currency codes to country names and flag emojis
const currencyData = {
    "USD": { name: "United States Dollar", flag: "🇺🇸" },
    "EUR": { name: "Euro", flag: "🇪🇺" },
    "GBP": { name: "British Pound Sterling", flag: "🇬🇧" },
    "JPY": { name: "Japanese Yen", flag: "🇯🇵" },
    "AUD": { name: "Australian Dollar", flag: "🇦🇺" },
    "CAD": { name: "Canadian Dollar", flag: "🇨🇦" },
    "CHF": { name: "Swiss Franc", flag: "🇨🇭" },
    "CNY": { name: "Chinese Yuan", flag: "🇨🇳" },
    "INR": { name: "Indian Rupee", flag: "🇮🇳" },
    "RUB": { name: "Russian Ruble", flag: "🇷🇺" },
    "BRL": { name: "Brazilian Real", flag: "🇧🇷" },
    "ZAR": { name: "South African Rand", flag: "🇿🇦" },
    "MXN": { name: "Mexican Peso", flag: "🇲🇽" },
    "SGD": { name: "Singapore Dollar", flag: "🇸🇬" },
    "HKD": { name: "Hong Kong Dollar", flag: "🇭🇰" },
    "KRW": { name: "South Korean Won", flag: "🇰🇷" },
    "TRY": { name: "Turkish Lira", flag: "🇹🇷" },
    "NOK": { name: "Norwegian Krone", flag: "🇳🇴" },
    "SEK": { name: "Swedish Krona", flag: "🇸🇪" },
    "NZD": { name: "New Zealand Dollar", flag: "🇳🇿" }
};

function populateCurrencyOptions() {
    const currencies = Object.keys(staticRates);
    currencies.forEach(currency => {
        const option1 = document.createElement('option');
        option1.value = currency;
        if (currencyData[currency]) {
            option1.textContent = `${currencyData[currency].flag} ${currency} - ${currencyData[currency].name}`;
        } else {
            option1.textContent = currency;
        }
        fromCurrency.appendChild(option1);

        const option2 = document.createElement('option');
        option2.value = currency;
        if (currencyData[currency]) {
            option2.textContent = `${currencyData[currency].flag} ${currency} - ${currencyData[currency].name}`;
        } else {
            option2.textContent = currency;
        }
        toCurrency.appendChild(option2);
    });
    fromCurrency.value = 'USD';
    toCurrency.value = 'EUR';
}

function convertCurrency(event) {
    event.preventDefault();
    errorDiv.textContent = '';
    resultDiv.textContent = 'Converting...';

    const from = fromCurrency.value;
    const to = toCurrency.value;
    const amount = parseFloat(amountInput.value);

    if (isNaN(amount) || amount <= 0) {
        errorDiv.textContent = 'Please enter a valid amount greater than zero.';
        resultDiv.textContent = '';
        return;
    }

    if (!staticRates[from] || !staticRates[to]) {
        errorDiv.textContent = 'Invalid currency selected.';
        resultDiv.textContent = '';
        return;
    }

    const rate = staticRates[to] / staticRates[from];
    const convertedAmount = (amount * rate).toFixed(4);
    resultDiv.textContent = amount + ' ' + from + ' = ' + convertedAmount + ' ' + to;
}

document.getElementById('converter-form').addEventListener('submit', convertCurrency);

populateCurrencyOptions();
