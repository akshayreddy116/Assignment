import "./SearchBar.css";

export default function SearchBar({ search, setSearch }) {
  return (
    <div className="search-box">
      <span>🔍</span>
      <input
        className="search-input"
        type="text"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}