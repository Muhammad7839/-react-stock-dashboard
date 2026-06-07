import { useState } from 'react'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import StockGrid from './components/StockGrid.jsx'
import StockDetail from './components/StockDetail.jsx'
import { stocks } from './data/stocks.js'

// App is the top-level component. It owns all state so child components can stay simple and reusable.
function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedStock, setSelectedStock] = useState(null)
  const [filteredStocks, setFilteredStocks] = useState(stocks)

  // State is managed here: typing in SearchBar updates the query and the filtered stock list.
  const handleSearch = (query) => {
    const normalizedQuery = query.trim().toLowerCase()

    setSearchQuery(query)
    setFilteredStocks(
      stocks.filter((stock) => {
        return (
          stock.symbol.toLowerCase().includes(normalizedQuery) ||
          stock.name.toLowerCase().includes(normalizedQuery) ||
          stock.sector.toLowerCase().includes(normalizedQuery)
        )
      }),
    )
  }

  return (
    <main className="app-shell">
      <Header
        title="React Stock Price Dashboard"
        subtitle="Search mock market data, review daily movers, and inspect seven-day price history."
      />

      <SearchBar value={searchQuery} onSearch={handleSearch} />

      <StockGrid stocks={filteredStocks} onSelect={setSelectedStock} />

      {selectedStock && (
        <StockDetail
          stock={selectedStock}
          onClose={() => setSelectedStock(null)}
        />
      )}
    </main>
  )
}

export default App
