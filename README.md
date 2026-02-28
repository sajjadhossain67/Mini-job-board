# Mini Job Board

A fully responsive job board application built with React and Tailwind CSS for demo purposes.

## Features

- 📋 Browse job listings with search and filter capabilities
- 🔍 Search jobs by title or company name
- 🎯 Filter jobs by category and location
- 📄 View detailed job descriptions
- 📝 Apply for jobs with a submission form
- 👨‍💼 Admin dashboard to manage job listings
- 📱 Fully responsive design (mobile, tablet, desktop)

## Tech Stack

- **Framework:** React 18
- **Routing:** React Router v6
- **Styling:** Tailwind CSS
- **Build Tool:** Vite
- **State Management:** React Hooks (useState, useEffect)

## Getting Started

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm preview
```

## Project Structure

```
src/
├── components/         # Reusable components
│   ├── Navbar.jsx
│   ├── JobCard.jsx
│   ├── SearchBar.jsx
│   ├── FilterPanel.jsx
│   ├── ApplicationForm.jsx
│   └── JobForm.jsx
├── pages/             # Page components
│   ├── JobListPage.jsx
│   ├── JobDetailPage.jsx
│   └── AdminDashboard.jsx
├── data/              # Mock data
│   └── jobs.js
├── styles/            # Global styles
│   └── globals.css
├── App.jsx            # Main app component with routing
└── main.jsx           # Application entry point
```

## Routes

- `/` - Job Listings Page (Homepage)
- `/jobs/:id` - Job Detail Page with Application Form
- `/admin` - Admin Dashboard for Managing Jobs

## Features Details

### Job Listings Page

- Display all available jobs in a responsive grid
- Search functionality to filter by job title or company
- Filter panel for category and location
- Each job card shows: title, company, location, category, and description preview

### Job Detail Page

- Full job information display
- Application form with validation
- Fields: Name, Email, Resume Link, Cover Note
- Success message on form submission (demo only, no API calls)

### Admin Dashboard

- Add new job listings
- View all jobs in a table format
- Delete job listings
- Form validation for new job entries

## Mock Data

The application uses local mock data stored in `src/data/jobs.js`. All operations (search, filter, add, delete) work with this local data - no backend API is required.

## Responsive Design

The application is fully responsive with breakpoints:

- **Mobile:** Single column layout
- **Tablet:** 2-column grid
- **Desktop:** 3-column grid

## Demo Notice

This is a demo application. All data is stored locally and resets on page refresh. No actual API calls are made.

## License

This project is for demonstration purposes only.
