export default function SearchPanel({
  filters,
  onFilterChange,
  onSearch,
  onClear,
}) {
  return (
    <div className="search-panel">
      <div className="search-row">

        <div className="field-group">
          <label htmlFor="search-input">Search</label>
          <input
            type="text"
            id="search-input"
            placeholder="Name, city, blood group…"
            aria-label="Search donors"
            value={filters.query}
            onChange={e => onFilterChange('query', e.target.value)}
          />
        </div>

        <div className="field-group">
          <label htmlFor="bg-filter">Blood Group</label>
          <select
            id="bg-filter"
            aria-label="Filter by blood group"
            value={filters.bloodGroup}
            onChange={e => onFilterChange('bloodGroup', e.target.value)}
          >
            <option value="">All Groups</option>
            <option value="A+">A+</option>
            <option value="A-">A−</option>
            <option value="B+">B+</option>
            <option value="B-">B−</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB−</option>
            <option value="O+">O+</option>
            <option value="O-">O−</option>
          </select>
        </div>

        <div className="field-group">
          <label htmlFor="avail-filter">Availability</label>
          <select
            id="avail-filter"
            aria-label="Filter by availability"
            value={filters.available}
            onChange={e => onFilterChange('available', e.target.value)}
          >
            <option value="">Any</option>
            <option value="yes">Available now</option>
            <option value="no">Unavailable</option>
          </select>
        </div>

        <div className="field-group" style={{ flexDirection: 'row', gap: '8px' }}>
          <button
            className="btn btn-primary"
            id="search-btn"
            aria-label="Search"
            onClick={onSearch}
          >
            🔍 Search
          </button>
          <button
            className="btn btn-outline"
            id="clear-btn"
            title="Clear filters"
            aria-label="Clear filters"
            style={{ padding: '9px 12px' }}
            onClick={onClear}
          >
            ✕
          </button>
        </div>

      </div>
    </div>
  );
}
