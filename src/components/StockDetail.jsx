// StockDetail is the modal view for the selected stock. App.jsx owns selectedStock and passes onClose.
function StockDetail({ stock, onClose }) {
  const isPositive = stock.change >= 0
  const changeClassName = isPositive ? 'positive' : 'negative'
  const sign = isPositive ? '+' : ''
  const minPrice = Math.min(...stock.priceHistory)
  const maxPrice = Math.max(...stock.priceHistory)
  const priceRange = maxPrice - minPrice || 1

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="stock-detail" role="dialog" aria-modal="true">
        <button type="button" className="close-button" onClick={onClose}>
          Close
        </button>

        <div className="stock-detail__header">
          <div>
            <h2>
              {stock.symbol} - {stock.name}
            </h2>
            <p>{stock.sector}</p>
          </div>
          <strong>${stock.price.toFixed(2)}</strong>
        </div>

        <dl className="detail-list">
          <div>
            <dt>Daily change</dt>
            <dd className={changeClassName}>
              {sign}
              {stock.change.toFixed(2)}
            </dd>
          </div>
          <div>
            <dt>Change percent</dt>
            <dd className={changeClassName}>
              {sign}
              {stock.changePercent.toFixed(2)}%
            </dd>
          </div>
          <div>
            <dt>Sector</dt>
            <dd>{stock.sector}</dd>
          </div>
        </dl>

        <div className="history-section">
          <h3>Seven-day price history</h3>
          <div className="bar-chart" aria-label="Seven-day price history chart">
            {stock.priceHistory.map((price, index) => {
              const height = 28 + ((price - minPrice) / priceRange) * 72

              return (
                <div className="bar-column" key={`${stock.symbol}-${price}-${index}`}>
                  <div className="bar-value">${price.toFixed(2)}</div>
                  <div className="bar-track">
                    <div className="bar" style={{ height: `${height}%` }} />
                  </div>
                  <span>Day {index + 1}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

export default StockDetail
