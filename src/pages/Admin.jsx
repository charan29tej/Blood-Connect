import { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchDonorsFromAPI } from '../utils/api';
import { getDonorStats } from '../utils/filters';
import {
  getRegisteredDonors,
  removeRegisteredDonor,
  updateDonorAvailability,
  isUserRegistered,
} from '../utils/storage';
import { useToast } from '../context/ToastContext';

export default function Admin() {
  const showToast = useToast();
  const navigate = useNavigate();
  const hasAccess = isUserRegistered();

  const [apiDonors, setApiDonors] = useState([]);
  const [localDonors, setLocalDonors] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // All donors = registered + API
  const allDonors = useMemo(
    () => [...localDonors, ...apiDonors],
    [localDonors, apiDonors]
  );

  const stats = useMemo(() => getDonorStats(allDonors), [allDonors]);

  // Filter by search query
  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase();
    if (!q) return allDonors;
    return allDonors.filter(d => d.name.toLowerCase().includes(q));
  }, [allDonors, searchQuery]);

  // Load data
  useEffect(() => {
    if (!hasAccess) return;

    setLocalDonors(getRegisteredDonors());

    fetchDonorsFromAPI(20)
      .then(donors => setApiDonors(donors))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [hasAccess]);

  const handleToggleAvailability = useCallback((id) => {
    const donor = allDonors.find(d => d.id === id);
    if (!donor) return;

    if (donor.source === 'registered') {
      updateDonorAvailability(id, !donor.available);
      setLocalDonors(getRegisteredDonors());
    } else {
      // Update API donor in local state
      setApiDonors(prev =>
        prev.map(d => d.id === id ? { ...d, available: !d.available } : d)
      );
    }

    showToast(
      `${donor.name} marked as ${!donor.available ? 'available' : 'inactive'}`,
      'info'
    );
  }, [allDonors, showToast]);

  const handleRemove = useCallback((id) => {
    const donor = allDonors.find(d => d.id === id);
    if (!donor) return;

    if (donor.source === 'registered') {
      removeRegisteredDonor(id);
      setLocalDonors(getRegisteredDonors());
    } else {
      setApiDonors(prev => prev.filter(d => d.id !== id));
    }

    showToast(`${donor.name} removed from registry`, 'info');
  }, [allDonors, showToast]);

  // Access gate — shown after all hooks are declared
  if (!hasAccess) {
    return (
      <section className="page-section" id="section-admin">
        <div className="access-denied">
          <div className="access-denied-icon">🔒</div>
          <h2>Admin Access Restricted</h2>
          <p>You need to register as a donor before you can access the admin panel.</p>
          <button className="btn btn-primary" onClick={() => navigate('/register')}>
            ➕ Register as Donor
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section" id="section-admin">

      {/* Admin Stats */}
      <div className="admin-stats">
        <div className="stat-card">
          <div className="stat-num" id="admin-total">{stats.total}</div>
          <div className="stat-label">Total Donors</div>
        </div>
        <div className="stat-card">
          <div className="stat-num" id="admin-avail" style={{ color: 'var(--green)' }}>
            {stats.available}
          </div>
          <div className="stat-label">Available</div>
        </div>
        <div className="stat-card urgent">
          <div className="stat-num" id="admin-inactive">{stats.unavailable}</div>
          <div className="stat-label">Inactive</div>
        </div>
      </div>

      {/* Admin Toolbar */}
      <div className="admin-toolbar">
        <h2 style={{ fontSize: '1.25rem' }}>All Registered Donors</h2>
        <div className="admin-search-wrap">
          <span className="admin-search-icon">🔍</span>
          <input
            type="text"
            id="admin-search"
            placeholder="Search by name…"
            aria-label="Search admin table"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Admin Table */}
      <div className="table-wrap">
        <table aria-label="Donor management table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Blood Group</th>
              <th>Location</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody id="admin-tbody">
            {loading ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                  Loading…
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                  No donors found
                </td>
              </tr>
            ) : (
              filtered.map(donor => (
                <tr key={donor.id} data-id={donor.id}>
                  <td style={{ fontWeight: 500 }}>{donor.name}</td>
                  <td>
                    <span className="pill pill-red">{donor.bloodGroup}</span>
                  </td>
                  <td>{donor.city}</td>
                  <td style={{ fontSize: '0.82rem' }}>{donor.phone}</td>
                  <td>
                    <span className={`pill ${donor.available ? 'pill-green' : 'pill-gray'}`}>
                      {donor.available ? 'Available' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => handleToggleAvailability(donor.id)}
                      >
                        Toggle
                      </button>
                      <button
                        className="btn btn-sm"
                        style={{
                          background: 'var(--red-light)',
                          color: 'var(--red-dark)',
                          border: '1px solid var(--red-mid)',
                        }}
                        onClick={() => handleRemove(donor.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </section>
  );
}
