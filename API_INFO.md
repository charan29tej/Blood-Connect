# API Information

This project loads donor profile data from the public `randomuser.me` API.

- Public API used: `https://randomuser.me/api/`
- API key: None required or used in this repository

Relevant files:

- `src/utils/api.js` — constructs the request URL and fetches donor data
- `src/pages/Dashboard.jsx` — calls `fetchDonorsFromAPI`
- `src/pages/Admin.jsx` — also calls `fetchDonorsFromAPI`
- `src/components/Footer.jsx` — includes a link to `randomuser.me`
