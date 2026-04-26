# Todo App (Frontend)

A fully functional, highly responsive Task Management application built with **React, TypeScript, and Vite**. This application features a custom-built, immersive "Cyberpunk Neon" design system and strictly follows modern React architectural patterns.

## Features

- **Secure Authentication:** Full User Registration and Login flow. JWT tokens are securely managed in local storage and automatically attached to requests via Axios interceptors.
- **Protected Routes:** Unauthorized users are instantly redirected to the login screen.
- **Full Task CRUD:** Seamlessly create, read, update, and delete objectives.
- **Inline Editing:** Edit your tasks directly within the list view without navigating away.
- **Advanced Filtering & Search:**
  - Debounced search allows you to instantly scan for objectives.
  - Filter by "Completed" or "Pending" status.
- **Pagination:** Automatically handles high volumes of tasks by splitting them into navigable pages.
- **Custom Cyberpunk UI:** A responsive, dark-mode-first aesthetic with glowing neon accents, custom CRT scanline effects, and dynamic hover states.
- **Clean Architecture:** Business logic and state management are strictly separated from UI components using the **Custom Hook Pattern** (e.g., `useTaskList`, `useLogin`).

## Technology Stack

- **Framework:** React 18 + Vite
- **Language:** TypeScript
- **Styling:** Custom Vanilla CSS (CSS Variables, Flexbox, Media Queries)
- **Routing:** React Router v6
- **HTTP Client:** Axios
- **Notifications:** React Hot Toast

## Project Structure

```text
src/
├── api/
│   └── axios.ts             # Centralized Axios instance with JWT interceptors
├── components/
│   ├── common/
│   │   ├── Loader.tsx       # Loading spinner component
│   │   └── ProtectedRoute.tsx # Route wrapper for authenticated users
│   └── layout/
│       ├── Header.tsx       # Global responsive Navbar
│       └── Layout.tsx       # Main application layout wrapper
├── context/
│   └── AuthContext.tsx      # Global state for user authentication
├── hooks/
│   └── useAuth.ts           # Custom hook to access AuthContext
├── pages/
│   ├── auth/
│   │   ├── Login.tsx        # Login UI
│   │   ├── useLogin.ts      # Login business logic
│   │   ├── Register.tsx     # Register UI
│   │   └── useRegister.ts   # Register business logic
│   └── tasks/
│       ├── TaskList.tsx     # Main Task Dashboard UI
│       └── useTaskList.ts   # Complex state management & CRUD logic for Tasks
├── services/
│   ├── authService.ts       # Auth API calls
│   └── taskService.ts       # Task API calls
├── styles/
│   └── global.css           # Global Cyberpunk Theme definitions
├── types/
│   ├── auth.types.ts        # TypeScript interfaces for Auth
│   └── task.types.ts        # TypeScript interfaces for Tasks
└── utils/
    └── storage.ts           # Local storage utilities for JWT management
```

## Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### 1. Installation

Clone the repository and install the dependencies:

```bash
cd todo-frontend
npm install
```

### 2. Environment Setup

Create a `.env` file in the root of the project (where `package.json` is located) and define your backend API URL. If you are running the backend locally, it will default to `http://localhost:5000/api`. 

To connect to a live backend, add the following line:

```env
VITE_API_URL=https://your-live-api-url.com/api
```

### 3. Run the Development Server

Start the Vite development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## 📦 Production Build

To build the application for production, run:

```bash
npm run build
```

This will generate a highly optimized bundle in the `dist/` directory, ready to be deployed to Vercel, Netlify, or any static hosting provider.
