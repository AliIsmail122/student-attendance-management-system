# Student Attendance Management System

A full-stack web application for managing student attendance, course sessions, and attendance reports — with role-based access for admins, instructors, and students.

---

## Overview

This system provides a streamlined solution for educational institutions to track and manage student attendance across courses and sessions. Each role has a tailored experience: admins oversee the entire platform, instructors manage their courses and mark attendance, and students view their own records.

---

## Tech Stack

- **Frontend** — React.js
- **Styling** — CSS3
- **Package Manager** — npm

---

## Getting Started

### Prerequisites

- Node.js v16 or higher
- npm v8 or higher

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/AliIsmail122/student-attendance-management-system.git
cd student-attendance-management-system
npm install
```

### Running the App

```bash
npm start
```

Opens at [http://localhost:3000](http://localhost:3000). The page reloads automatically on file changes.

### Running Tests

```bash
npm test
```

Launches the test runner in interactive watch mode.

### Production Build

```bash
npm run build
```

Outputs an optimized, minified build to the `build/` folder — ready for deployment.

---

## Roles & Access

| Role | Capabilities |
|---|---|
| Admin | Manage users, courses, and system settings |
| Instructor | Create sessions, mark and review attendance |
| Student | View personal attendance records and reports |

---

## Project Structure

```
src/
├── components/
│   ├── Attendence.jsx      # Attendance tracking view
│   ├── Dashboard.jsx       # Main dashboard for overview and stats
│   ├── Navbar.jsx          # Top navigation bar
│   └── Students.jsx        # Student listing and management
├── App.js                  # Root component and routing
├── App.css                 # Global app styles
├── index.js                # Application entry point
├── index.css               # Base styles
├── items.js                # Static data and constants
├── TableContents.js        # Table rendering logic
├── reportWebVitals.js      # Performance monitoring
└── setupTests.js           # Test configuration
```

---

## Scripts Reference

| Command | Description |
|---|---|
| `npm start` | Start development server |
| `npm test` | Run test suite |
| `npm run build` | Build for production |

---

## Deployment

Build the app with `npm run build`, then serve the contents of the `build/` folder using any static hosting provider (Vercel, Netlify, GitHub Pages, etc.).

Refer to the [Create React App deployment docs](https://facebook.github.io/create-react-app/docs/deployment) for platform-specific guides.

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## License

This project is licensed under the MIT License.
