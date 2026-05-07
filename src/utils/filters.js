/**
 * @param {Array}  donors - Full donor array
 * @param {string} query  - Search keyword
 * @returns {Array}
 */
function searchDonors(donors, query) {
  if (!query || !query.trim()) return donors;

  const q = query.trim().toLowerCase();

  return donors.filter(donor => {
    return (
      donor.name.toLowerCase().includes(q) ||
      donor.city.toLowerCase().includes(q) ||
      donor.bloodGroup.toLowerCase().includes(q) ||
      donor.email.toLowerCase().includes(q)
    );
  });
}

/**
 * @param {Array}  donors     - Donor array
 * @param {string} bloodGroup
 * @returns {Array}
 */
function filterByBloodGroup(donors, bloodGroup) {
  if (!bloodGroup) return donors;
  return donors.filter(donor => donor.bloodGroup === bloodGroup);
}

/**
 * @param {Array}   donors    - Donor array
 * @param {string}  available - "yes" | "no" | "" for all
 * @returns {Array}
 */
function filterByAvailability(donors, available) {
  if (!available) return donors;
  return donors.filter(donor =>
    available === 'yes' ? donor.available === true : donor.available === false
  );
}

/**
 * @param {Array}  donors   - Donor array
 * @param {string} sortBy   - "name" | "age-asc" | "age-desc" | "donations" | "available"
 * @returns {Array}
 */
function sortDonors(donors, sortBy) {
  return donors.slice().sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'age-asc':
        return a.age - b.age;
      case 'age-desc':
        return b.age - a.age;
      case 'donations':
        return (b.donations || 0) - (a.donations || 0);
      case 'available':
        return (b.available ? 1 : 0) - (a.available ? 1 : 0);
      default:
        return 0;
    }
  });
}

/**
 * @param {Array}  donors  - Full donor array
 * @param {Object} options - { query, bloodGroup, available, sortBy }
 * @returns {Array}
 */
export function applyAllFilters(donors, { query = '', bloodGroup = '', available = '', sortBy = '' }) {
  let result = donors;

  result = searchDonors(result, query);
  result = filterByBloodGroup(result, bloodGroup);
  result = filterByAvailability(result, available);
  result = sortDonors(result, sortBy);

  return result;
}

/**
 * @param {Array}  donors      - Filtered donor array
 * @param {number} page        - Current page (1-indexed)
 * @param {number} perPage     - Items per page
 * @returns {{ items: Array, totalPages: number, currentPage: number }}
 */
export function paginate(donors, page, perPage = 9) {
  const totalPages = Math.max(1, Math.ceil(donors.length / perPage));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * perPage;
  const items = donors.slice(start, start + perPage);
  return { items, totalPages, currentPage: safePage };
}

/**
 * @param {Array} donors
 * @returns {{ total, available, unavailable, byGroup }}
 */
export function getDonorStats(donors) {
  const total = donors.length;
  const available = donors.filter(d => d.available).length;
  const unavailable = donors.filter(d => !d.available).length;

  const byGroup = donors.reduce((acc, donor) => {
    acc[donor.bloodGroup] = (acc[donor.bloodGroup] || 0) + 1;
    return acc;
  }, {});

  return { total, available, unavailable, byGroup };
}
