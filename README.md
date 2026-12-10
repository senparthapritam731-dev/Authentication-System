# Authentication System (AuthGuard)

A React web application built with **Vite** and **React Router** featuring user sign-in, account registration, form validation, protected routes, and session persistence via `localStorage`.

## Live Demo & Repository

- **Live Deployment:** [https://authentication-system-five-gamma.vercel.app/](https://authentication-system-five-gamma.vercel.app/)
- **GitHub Repository:** [https://github.com/senparthapritam731-dev/Authentication-System](https://github.com/senparthapritam731-dev/Authentication-System)

## Key Features

- **Dashboard (`/`)**: Displays active session status, registered account count, protected-route status, and quick links to sign in, register, or view the profile.
- **Login (`/login`)**: Authenticates users by matching email and password against registered accounts (including a pre-seeded demo account) and redirects back to the intended protected route when available.
- **Register (`/register`)**: Validates password length (minimum 6 characters), password confirmation matching, and duplicate email checks before creating a new user and starting a session.
- **Protected Profile (`/profile`)**: Guarded by `ProtectedRoute` so unauthenticated visitors are redirected to `/login`; authenticated users can view account details, update their display name or role, and sign out.
- **Session & User Persistence**: Persists registered users (`authguard_users`) and active session state (`authguard_session`) in browser `localStorage`.

## Project Structure

```text
src/
├── components/
│   ├── Navbar.jsx
│   └── ProtectedRoute.jsx
├── pages/
│   ├── Dashboard.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   └── Profile.jsx
├── App.jsx
├── index.css
└── main.jsx
