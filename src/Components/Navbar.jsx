function Navbar({ search, setSearch }) {
  return (
    <header className="navbar">
      <h1>Employee Directory</h1>

      <input
        type="text"
        placeholder="Search employee..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </header>
  )
}

export default Navbar