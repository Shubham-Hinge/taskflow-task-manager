
import { Bell, Search } from "lucide-react";

function Header({ searchTerm, setSearchTerm }) {
  return (
    <header className="header">
      <div>
        <h2>Dashboard</h2>
        <p>Manage your daily activities</p>
      </div>

      <div className="header-right">
        <div className="search-box">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              className="clear-search"
              title="Clear search"
            >
              ×
            </button>
          )}
        </div>

        <Bell size={21} />

        <div className="avatar">TF</div>
      </div>
    </header>
  );
}

export default Header;
