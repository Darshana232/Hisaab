import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './styles/vintage.css';

import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import AddTransaction from './pages/AddTransaction';
import Budget from './pages/Budget';
import Analytics from './pages/Analytics';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📖 REACT CONCEPT: COMPONENTS
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   A React "component" is a FUNCTION that returns JSX (HTML-like syntax).
   JSX looks like HTML but it's actually JavaScript underneath.

   Think of components like chapters in our ledger — each page (Dashboard,
   Transactions, etc.) is a component, and the Layout is the book's binding
   that wraps around every page.

   WHY COMPONENTS?
   Instead of one giant HTML file, we split the UI into small, reusable
   pieces. Each piece manages its own display logic. This is called
   "component-based architecture" — the core philosophy of React.

   COMMON BEGINNER MISTAKE:
   Putting ALL your code in App.jsx. The App component should ONLY do
   routing and top-level providers. Each page gets its own file.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📖 REACT CONCEPT: ROUTING (React Router DOM v6)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   In a traditional website, clicking a link loads a WHOLE NEW HTML page
   from the server. In React (a Single Page Application), we fake this:
   the page never actually reloads — React just swaps out the component
   being rendered based on the URL.

   KEY PIECES:
   - <BrowserRouter>  → wraps the app, gives it URL awareness
   - <Routes>         → the "table of contents" — matches URL to component
   - <Route>          → a single entry: "when URL is /budget, show <Budget />"
   - <Navigate>       → a redirect: "when URL is /, go to /dashboard"
   - <Layout />       → a shared wrapper (sidebar, navbar) around every page

   The "element" prop is WHERE we pass our page component.
   The "path" prop is WHAT URL triggers it.

   COMMON BEGINNER MISTAKE:
   Forgetting to wrap Routes inside BrowserRouter. Without it, React
   has no idea what the current URL is.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function App() {
  return (
    <BrowserRouter>
      {/* Toast notifications — vintage styled, positioned top-right */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="light"
      />

      {/* All pages share the same Layout (navbar + sidebar) */}
      <Layout>
        <Routes>
          {/* Redirect root "/" to Dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* Our 5 main pages — each is a "chapter" in the ledger */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/transactions/new" element={<AddTransaction />} />
          <Route path="/budget" element={<Budget />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ✅ WHAT JUST HAPPENED?
   We set up the "skeleton" of our entire app:
   1. BrowserRouter makes the app URL-aware
   2. Layout wraps every page with consistent navigation
   3. Routes defines 5 pages: Dashboard, Transactions, AddTransaction,
      Budget, Analytics
   4. Navigate redirects "/" → "/dashboard" so users always land there
   5. ToastContainer enables pop-up notifications anywhere in the app

   This is the ENTRY POINT — main.jsx renders <App />, and App renders
   everything else. Like a book cover that holds all the chapters.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
