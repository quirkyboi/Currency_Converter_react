import { useState } from "react";
import Card from "./components/Card";

const currencies = {
  usd: 1,
  eur: 0.92,
  inr: 83.12,
  gbp: 0.8,
  jpy: 147.65,
  aud: 1.55,
  cad: 1.34,
  chf: 0.89,
  cny: 7.27,
  rub: 93.5,
};

function App() {
  const [fromValue, setFromValue] = useState(0);
  const [fromCurrency, setFromCurrency] = useState("usd");
  const [toValue, setToValue] = useState(0);
  const [toCurrency, setToCurrency] = useState("inr");

  const handleConvert = () => {
    const rate = currencies[toCurrency] / currencies[fromCurrency];
    setToValue((fromValue * rate).toFixed(2));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br bg-black p-6">
      <div className="w-full max-w-md p-6 rounded-3xl bg-white/10 backdrop-blur-lg shadow-2xl border border-white/20">
        <h1 className="text-3xl font-bold text-white text-center mb-6 tracking-wide">
          💱 Currency Converter
        </h1>

        {/* From */}
        <Card
          label="From"
          value={fromValue}
          onValueChange={setFromValue}
          currency={fromCurrency}
          onCurrencyChange={setFromCurrency}
          currencies={currencies}
        />

        {/* Swap */}
        <div className="flex justify-center my-4">
          <button
            className="bg-gradient-to-r from-yellow-100 to-green-300 text-black cursor-pointer px-4 py-2 rounded-full shadow-md hover:scale-105 transition-transform duration-200"
            onClick={() => {
              setFromCurrency(toCurrency);
              setToCurrency(fromCurrency);
              setFromValue(toValue);
              setToValue(fromValue);
            }}
          >
           Swap
          </button>
        </div>

        {/* To */}
        <Card
          label="To"
          value={toValue}
          onValueChange={setToValue}
          currency={toCurrency}
          onCurrencyChange={setToCurrency}
          currencies={currencies}
        />

        {/* Convert Button */}
        <button
          onClick={handleConvert}
          className="w-full mt-6 py-3 rounded-xl text-lg font-semibold bg-gradient-to-r from-yellow-100 to-green-300 text-black cursor-pointer shadow-lg hover:opacity-90 active:scale-95 transition-all"
        >
          Convert {fromCurrency.toUpperCase()} ➝ {toCurrency.toUpperCase()}
        </button>
      </div>
    </div>
  );
}

export default App;
