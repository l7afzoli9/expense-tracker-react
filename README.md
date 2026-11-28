# Expense Tracker (React + Vite)

A modern personal finance & budget management frontend built with **React**, **Vite**, **Chart.js**, **Framer Motion**, and **Lucide Icons**, connected to a **PHP + MySQL** REST API.

## Tech Stack
- **Frontend:** React 19, Vite, React Router (`react-router-dom`)
- **Charts & UI:** `chart.js`, `react-chartjs-2`, `framer-motion`, `lucide-react`
- **Backend:** PHP + MySQL REST API (`http://localhost/expenses-tracker`)

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the PHP + MySQL backend**
   - Start **Apache** and **MySQL** in XAMPP.
   - Import `schema.sql` from `C:\xampp\htdocs\expenses-tracker\schema.sql` into MySQL (`expense_tracker`).

3. **Run the development server**
   ```bash
   npm run dev
   ```
   Vite proxies `/api` and `/exports` to `http://localhost/expenses-tracker` (configured in `vite.config.js`).

## Available Scripts
- `npm run dev` — Start Vite dev server
- `npm run build` — Build for production
- `npm run lint` — Run ESLint
- `npm run preview` — Preview production build

## Project Structure
```text
src/
  api/          # API client setup
  components/   # Navbar, HeroMockup, AnalyticsPreview, AuthPreviewModal
  Pages/        # App (Landing), NotFound, auth/ (Login, Signup)
  styles/       # App.css, Login.css, Signup.css, index.css
  main.jsx      # Router & app entry
```
