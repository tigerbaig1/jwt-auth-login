# JWT Auth Login System

## Project Overview

This is a functional **JWT-based login system** built using **React** and **Vite**.  
It demonstrates how to implement authentication in a frontend application, manage user state, protect routes, and create a clean, modern UI.  

The project is designed as a **demo e-commerce style login system** but can be adapted to any React application.

---

## Features / Deliverables

1. **Functional Login System**
   - Users can log in using a username and password.
   - Authentication state is managed using a React context.
   - JSON Web Token (JWT) is stored in **localStorage** for session persistence.

2. **Protected Routes**
   - The dashboard route is protected; users cannot access it without logging in.
   - Redirects unauthenticated users back to the login page.

3. **Logout Functionality**
   - Users can log out, which clears the token and authentication state.

4. **Modern UI**
   - Clean and responsive login and dashboard pages.
   - Optional glassmorphism card design for a professional look.

---

## Project Structure

src/
├─ api/
│ └─ axios.js # Axios instance for API calls
├─ auth/
│ └─ AuthContext.jsx # React context for authentication
├─ components/
│ └─ ProtectedRoute.jsx # Protect dashboard route
├─ pages/
│ ├─ Login.jsx # Login form page
│ └─ Dashboard.jsx # Dashboard page
├─ App.jsx # Main app with routing
└─ main.jsx # Entry point


---

## Technology Stack

- **Frontend:** React + Vite  
- **Styling:** Tailwind CSS  
- **Routing:** React Router DOM v7  
- **HTTP Requests:** Axios (can be connected to backend API)  
- **Authentication:** JSON Web Token (JWT) stored in localStorage  

---

## How to Run the Project

1. Clone the repository:

```bash
git clone https://github.com/tigerbaig1/jwt-auth-login.git
cd jwt-auth-login
