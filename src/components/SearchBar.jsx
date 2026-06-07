// SearchBar is a controlled input. App.jsx owns the search state and passes value and onSearch as props.
function SearchBar({ value, onSearch }) {
  return (
    <section className="search-section" aria-label="Stock search">
      <label htmlFor="stock-search">Search stocks</label>
      <input
        id="stock-search"
        type="text"
        value={value}
        placeholder="Search by symbol, company, or sector..."
        onChange={(event) => onSearch(event.target.value)}
      />
    </section>
  )
}

export default SearchBar
