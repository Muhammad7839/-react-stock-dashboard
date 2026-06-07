// Header displays the page title and subtitle. It receives both values as props and manages no state.
function Header({ title, subtitle }) {
  return (
    <header className="header">
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </header>
  )
}

export default Header
