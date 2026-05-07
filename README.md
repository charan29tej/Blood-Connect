# Blood-Connect

A blood donor finder application built with React + Vite. This platform helps connect donors and recipients quickly, featuring search, filtering, and donor management capabilities.

## Features

- Browse and search available blood donors
- Filter by blood group and availability
- Responsive UI with dark/light theme support
- Admin panel for donor management
- Donor registration
- Real-time stats and availability tracking
- Data persistence with localStorage

## Tech Stack

- **Frontend:** React 18 + Vite
- **Styling:** CSS3 with CSS Variables
- **State Management:** React Context API
- **API:** randomuser.me (public API for mock donor data)
- **Build Tool:** Vite
- **Linting:** ESLint

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Start dev server: `npm run dev`
4. Build for production: `npm run build`

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/         # Page components (Dashboard, Admin, Register)
├── context/       # React Context for global state
├── utils/         # Helper functions and API integration
└── index.css      # Global styles with animations
```

## API Documentation

See [API_INFO.md](./API_INFO.md) for details on the public APIs used.
