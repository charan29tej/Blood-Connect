import { useState, useEffect, useCallback, useMemo } from 'react';
import { fetchDonorsFromAPI } from '../utils/api';
import { applyAllFilters, paginate, getDonorStats } from '../utils/filters';
import { getRegisteredDonors } from '../utils/storage';
import { useToast } from '../context/ToastContext';
import SearchPanel from '../components/SearchPanel';
import StatsBar from '../components/StatsBar';
import DonorCard from '../components/DonorCard';
import SkeletonCards from '../components/SkeletonCards';
import Pagination from '../components/Pagination';

const PER_PAGE = 9;

export default function Dashboard() {
  const showToast = useToast();

  const [apiDonors, setApiDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    query: '',
    bloodGroup: '',
    available: '',
    sortBy: 'available',
  });

  // Merge API donors with locally registered donors
  const allDonors = useMemo(() => {
    const registered = getRegisteredDonors();
    return [...registered, ...apiDonors];
  }, [apiDonors]);

  // Apply filters and pagination
  const filtered = useMemo(
    () => applyAllFilters(allDonors, filters),
    [allDonors, filters]
  );

  const { items, totalPages, currentPage: safePage } = useMemo(
    () => paginate(filtered, currentPage, PER_PAGE),
    [filtered, currentPage]
  );

  const stats = useMemo(() => getDonorStats(allDonors), [allDonors]);

  // Sync current page if it went out of bounds
  useEffect(() => {
    if (safePage !== currentPage) setCurrentPage(safePage);
  }, [safePage, currentPage]);

  // Fetch donors on mount
  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      try {
        const donors = await fetchDonorsFromAPI(20);
        if (!cancelled) {
          setApiDonors(donors);
          showToast(`Loaded ${donors.length} donors from API`, 'success');
        }
      } catch (err) {
        console.error('API fetch failed:', err);
        if (!cancelled) {
          showToast('Could not reach API — showing local donors only', 'info');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleFilterChange = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  }, []);

  const handleSearch = useCallback(() => {
    setCurrentPage(1);
  }, []);

  const handleClear = useCallback(() => {
    setFilters({ query: '', bloodGroup: '', available: '', sortBy: 'available' });
    setCurrentPage(1);
  }, []);

  return (
    <section className="page-section" id="section-home">

      {/* Hero */}
      <div className="hero">
        <div className="hero-badge">🔴 Emergency Response Platform</div>
        <h1>
          Find a <em>Blood Donor</em><br />Near You — Fast
        </h1>
        <p>Search by blood group and location to connect with available donors in seconds.</p>

        {/* API badge */}
        <div className="api-badge">
          🌐 Powered by randomuser.me public API
        </div>

        <SearchPanel
          filters={filters}
          onFilterChange={handleFilterChange}
          onSearch={handleSearch}
          onClear={handleClear}
        />
      </div>

      {/* Stats */}
      <StatsBar stats={stats} />

      {/* Toolbar */}
      <div className="toolbar">
        <div className="toolbar-left">
          <p className="results-count" id="results-count">
            {filtered.length < allDonors.length ? (
              <>
                Showing <strong>{filtered.length}</strong> of{' '}
                <strong>{allDonors.length}</strong> donors
              </>
            ) : (
              <>
                <strong>{allDonors.length}</strong> donor
                {allDonors.length !== 1 ? 's' : ''} found
              </>
            )}
          </p>
        </div>
        <div className="sort-group">
          <label htmlFor="sort-select">Sort by:</label>
          <select
            id="sort-select"
            aria-label="Sort donors"
            value={filters.sortBy}
            onChange={e => handleFilterChange('sortBy', e.target.value)}
          >
            <option value="available">Availability</option>
            <option value="name">Name A–Z</option>
            <option value="age-asc">Youngest First</option>
            <option value="age-desc">Oldest First</option>
            <option value="donations">Most Donations</option>
          </select>
        </div>
      </div>

      {/* Donor Grid */}
      <div className="donor-grid" id="donor-grid" role="list" aria-label="Donor search results">
        {loading ? (
          <SkeletonCards count={PER_PAGE} />
        ) : items.length === 0 ? (
          <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
            <div className="empty-icon">🔍</div>
            <h3>No donors found</h3>
            <p>Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          items.map((donor, i) => (
            <DonorCard key={donor.id} donor={donor} index={i} />
          ))
        )}
      </div>

      {/* Pagination */}
      {!loading && (
        <Pagination
          currentPage={safePage}
          totalPages={totalPages}
          onPageClick={setCurrentPage}
        />
      )}

    </section>
  );
}
