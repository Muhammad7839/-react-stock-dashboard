// StockCard renders one stock. It receives the stock object and an onClick function from StockGrid.
function StockCard({ stock, onClick }) {
  const isPositive = stock.change >= 0
  const changeClassName = isPositive ? 'positive' : 'negative'
  const sign = isPositive ? '+' : ''

  return (
    <button type="button" className="stock-card" onClick={onClick}>
      <div className="stock-card__top">
        <div>
          <h2>{stock.symbol}</h2>
          <p>{stock.name}</p>
        </div>
        <span>{stock.sector}</span>
      </div>

      <div className="stock-card__bottom">
        <strong>${stock.price.toFixed(2)}</strong>
        <div className={changeClassName}>
          {sign}
          {stock.change.toFixed(2)} ({sign}
          {stock.changePercent.toFixed(2)}%)
        </div>
      </div>
    </button>
  )
}

export default StockCard
