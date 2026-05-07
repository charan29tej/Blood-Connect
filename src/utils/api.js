/**
 * Blood groups used across the app.
 */
export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

/**

 * @param {number} count - Number of donors to fetch
 * @returns {Promise<Array>} - Array of donor objects
 */
export async function fetchDonorsFromAPI(count = 12) {
  const url = `https://randomuser.me/api/?results=${count}&inc=name,location,phone,email,picture,dob,nat&noinfo`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();

  const donors = data.results.map((user, index) => ({
    id: `api-${Date.now()}-${index}`,
    name: `${user.name.first} ${user.name.last}`,
    age: user.dob.age,
    city: `${user.location.city}, ${user.location.country}`,
    phone: user.phone,
    email: user.email,
    photo: user.picture.medium,
    bloodGroup: BLOOD_GROUPS[Math.floor(Math.random() * BLOOD_GROUPS.length)],
    available: Math.random() > 0.3, // ~70% available
    lastDonated: randomPastDate(),
    donations: Math.floor(Math.random() * 15),
    source: 'api',
    isFav: false,
  }));

  return donors;
}

/**

 * @returns {string}
 */
function randomPastDate() {
  const now = new Date();
  const daysAgo = Math.floor(Math.random() * 365) + 90; // 90–455 days ago
  const past = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
  return past.toISOString().split('T')[0];
}
