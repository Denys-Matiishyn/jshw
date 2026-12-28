const exchange = (sumUAH, currencyValues, exchangeCurrency) => {
    const targetCurrency = currencyValues.find(
        (item) => item.currency === exchangeCurrency
    );

    if (!targetCurrency) {
        return null;
    }

    return sumUAH / targetCurrency.value;
};

console.log(exchange(10000, [{ currency: 'USD', value: 40 }, { currency: 'EUR', value: 42 }], 'USD')); // 250
console.log(exchange(10000, [{ currency: 'yuan', value: 7 }, { currency: 'AED', value: 12 }], 'yuan')); // 1428.5714285714287