function Card({ label, value, onValueChange, currency, onCurrencyChange, currencies }) {
  return (
    <div className="flex flex-col bg-white/10 backdrop-blur-md rounded-2xl p-4 mb-4 shadow-md border border-white/20">
      <label className="text-white font-medium mb-2 text-lg">{label}</label>
      <div className="flex items-center space-x-3">
        <input
          type="number"
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
          className="flex-1 p-2 rounded-xl bg-white/80 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
        <select
          value={currency}
          onChange={(e) => onCurrencyChange(e.target.value)}
          className="p-2 rounded-xl bg-white/80 text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-400"
        >
          {Object.keys(currencies).map((curr) => (
            <option key={curr} value={curr}>
              {curr.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default Card;
