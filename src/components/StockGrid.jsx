import StockCard from './StockCard.jsx'

// StockGrid receives the filtered stocks array and passes each stock to StockCard with a select handler.
function StockGrid({ stocks, onSelect }) {
  if (stocks.length === 0) {
    return (
      <section className="empty-state">
        <h2>No stocks found</h2>
        <p>Try searching for a symbol, company name, or sector.</p>
      </section>
    )
  }

  return (
    <section className="stock-grid" aria-label="Stock list">
      {stocks.map((stock) => (
        <StockCard
          key={stock.symbol}
          stock={stock}
          onClick={() => onSelect(stock)}
        />
      ))}
    </section>
  )
}

export default StockGrid
