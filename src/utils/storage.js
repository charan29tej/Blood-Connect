const KEYS = {
  REGISTERED: 'bloodlink_registered_donors',
  FAVOURITES: 'bloodlink_favourites',
  THEME: 'bloodlink_theme',
  USER_REGISTERED: 'bloodlink_user_registered',
};

export function getRegisteredDonors() {
  try {
    return JSON.parse(localStorage.getItem(KEYS.REGISTERED)) || [];
  } catch {
    return [];
  }
}

export function saveRegisteredDonors(donors) {
  localStorage.setItem(KEYS.REGISTERED, JSON.stringify(donors));
}

export function addRegisteredDonor(donor) {
  const existing = getRegisteredDonors();
  existing.unshift(donor); // newest first
  saveRegisteredDonors(existing);
}

export function removeRegisteredDonor(id) {
  const updated = getRegisteredDonors().filter(d => d.id !== id);
  saveRegisteredDonors(updated);
}

export function updateDonorAvailability(id, available) {
  const donors = getRegisteredDonors();
  const updated = donors.map(d => d.id === id ? { ...d, available } : d);
  saveRegisteredDonors(updated);
}

export function getFavourites() {
  try {
    return JSON.parse(localStorage.getItem(KEYS.FAVOURITES)) || [];
  } catch {
    return [];
  }
}

export function toggleFavourite(id) {
  const favs = getFavourites();
  const isFav = favs.includes(id);
  const updated = isFav
    ? favs.filter(f => f !== id)
    : [...favs, id];
  localStorage.setItem(KEYS.FAVOURITES, JSON.stringify(updated));
  return !isFav;
}

export function isFavourite(id) {
  return getFavourites().includes(id);
}

export function getTheme() {
  return localStorage.getItem(KEYS.THEME) || 'light';
}

export function saveTheme(theme) {
  localStorage.setItem(KEYS.THEME, theme);
}

export function isUserRegistered() {
  return localStorage.getItem(KEYS.USER_REGISTERED) === 'true';
}

export function setUserRegistered() {
  localStorage.setItem(KEYS.USER_REGISTERED, 'true');
}
