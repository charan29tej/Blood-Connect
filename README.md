# 🩸 Blood-Connect

A modern, responsive web application designed to connect blood donors with recipients efficiently. Blood-Connect simplifies the process of finding available donors, managing donor information, and coordinating blood donations in emergency situations.

**Live Demo:** [Available on request]  
**Repository:** [github.com/charan29tej/Blood-Connect](https://github.com/charan29tej/Blood-Connect)

---

## ✨ Features

### Core Functionality
- **Donor Search & Discovery** – Find donors by blood group, location, and availability
- **Advanced Filtering** – Filter by blood group, availability status, and custom search queries
- **Sorting Options** – Sort by availability, name, age, and donation history
- **Donor Registry** – Register new donors with comprehensive information
- **Admin Dashboard** – Manage donors and view statistics
- **Favorites Management** – Save and organize preferred donors
- **Real-time Statistics** – View live donor availability and blood group distribution

### User Experience
- **Responsive Design** – Works seamlessly on desktop, tablet, and mobile devices
- **Dark/Light Theme** – Toggle between light and dark modes
- **Smooth Animations** – Enhanced UI with professional motion effects
- **Loading States** – Skeleton loading screens for optimal perceived performance
- **Toast Notifications** – Real-time feedback for user actions
- **Persistent Storage** – LocalStorage integration for data persistence

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Frontend Framework** | React 18 |
| **Build Tool** | Vite |
| **Styling** | CSS3 with CSS Variables |
| **State Management** | React Context API |
| **Routing** | React Router DOM |
| **API** | randomuser.me (Public API) |
| **Linting** | ESLint |
| **Package Manager** | npm |

---

## 📋 Prerequisites

- **Node.js** 16.x or higher
- **npm** 8.x or higher
- **Git** 2.x or higher

---

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/charan29tej/Blood-Connect.git
cd Blood-Connect
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 4. Build for Production
```bash
npm run build
```

### 5. Preview Production Build
```bash
npm run preview
```

---

## 📁 Project Structure

```
Blood-Connect/
├── src/
│   ├── components/              # Reusable React components
│   │   ├── DonorCard.jsx       # Individual donor card component
│   │   ├── SearchPanel.jsx     # Search and filter interface
│   │   ├── StatsBar.jsx        # Statistics display
│   │   ├── Pagination.jsx      # Pagination controls
│   │   ├── SkeletonCards.jsx   # Loading placeholder
│   │   ├── Header.jsx          # Navigation header
│   │   └── Footer.jsx          # Footer component
│   │
│   ├── pages/                   # Page-level components
│   │   ├── Dashboard.jsx       # Main search and discovery page
│   │   ├── Register.jsx        # Donor registration form
│   │   └── Admin.jsx           # Admin management panel
│   │
│   ├── context/                 # React Context API
│   │   └── ToastContext.jsx    # Toast notification system
│   │
│   ├── utils/                   # Utility functions
│   │   ├── api.js              # API integration and data fetching
│   │   ├── filters.js          # Search and filter logic
│   │   └── storage.js          # LocalStorage management
│   │
│   ├── assets/                  # Static assets
│   ├── App.jsx                 # Main application component
│   ├── index.css               # Global styles and animations
│   └── main.jsx                # Application entry point
│
├── public/                      # Public static files
├── index.html                  # HTML template
├── vite.config.js              # Vite configuration
├── eslint.config.js            # ESLint configuration
├── package.json                # Project dependencies
├── API_INFO.md                 # API documentation
└── README.md                   # This file
```

---

## 🎯 Usage

### Dashboard (Main Page)
- Browse all available donors
- Use the search panel to filter by:
  - Name, city, or blood group
  - Blood group (all 8 types)
  - Availability status
- Sort results by multiple criteria
- Mark donors as favorites
- Contact donors via call or message buttons

### Register Page
- Add new donors to the system
- Fill in complete donor information:
  - Personal details (name, age, DOB)
  - Location information
  - Blood group selection
  - Contact details
  - Donation history
- Data is saved locally

### Admin Dashboard
- View all registered donors
- Search and filter donors
- Manage donor information
- View comprehensive statistics
- Export and analyze data

---

## 📊 API Integration

### Public API Used
- **Service:** randomuser.me
- **Endpoint:** `https://randomuser.me/api/`
- **Authentication:** None required (Public API)
- **Rate Limit:** 500 requests per IP per day

For detailed API information, see [API_INFO.md](./API_INFO.md)

### Supported Blood Groups
- A+, A−
- B+, B−
- AB+, AB−
- O+, O−

---

## 🎨 Customization

### Theme Variables
Edit CSS variables in `src/index.css` under `:root` selector:

```css
:root {
  --red: #D93025;           /* Primary brand color */
  --green: #2E7D52;         /* Success/Available color */
  --blue: #1B5FA8;          /* Info color */
  --transition: 0.22s ...   /* Animation timing */
}
```

### Animation Configuration
- Hero entrance animations
- Card fade-up effects
- Smooth hover transitions
- Loading skeleton pulses

---

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🔒 Data Privacy

- All donor data is stored locally in the browser
- No server-side data persistence
- Favorites are saved in LocalStorage
- No personal data is sent to external servers (except randomuser.me for mock data)

---

## 📝 Available Scripts

```bash
# Start development server
npm run dev

# Build production bundle
npm run build

# Preview production build locally
npm run preview

# Run ESLint
npm run lint
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👥 Authors

- **Charan** – Lead Developer
- Project built as part of web development coursework

---

## 🙋 Support & Contact

For questions, suggestions, or bug reports:
- Open an issue on GitHub
- Contact: [Your Email/Contact Info]

---

## 🎓 Educational Purpose

This project is built for educational purposes as part of a web development course. It demonstrates:
- Modern React development practices
- Component-based architecture
- State management with Context API
- CSS animations and responsive design
- API integration
- Local storage management

---

## 🙏 Acknowledgments

- Icons and assets from public sources
- randomuser.me for providing mock user data
- React and Vite communities for excellent documentation
- All contributors and supporters

---

**Last Updated:** May 8, 2026  
**Current Version:** 1.0.0

