import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { FinanceProvider } from './context/FinanceContext'

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📖 REACT CONCEPT: THE ENTRY POINT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   This is where React "boots up." Three things happen:

   1. createRoot() → tells React which DOM element to control
   2. .render()    → tells React what to display inside it
   3. StrictMode   → enables extra dev-time checks (double-renders,
                     deprecated API warnings). Doesn't affect production.

   THE PROVIDER GOES HERE because it needs to wrap the ENTIRE app.
   If we put it inside a page, other pages couldn't access the data.

   Think of it like this:
   - <StrictMode>      → the "inspector" who checks our work
   - <FinanceProvider>  → the "broadcast tower" sending data
   - <App />            → the actual app that receives and displays data

   COMMON BEGINNER MISTAKE:
   Putting providers inside App.jsx instead of main.jsx.
   It works, but main.jsx is cleaner — App.jsx handles routing,
   main.jsx handles providers and bootstrapping.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FinanceProvider>
      <App />
    </FinanceProvider>
  </StrictMode>,
)

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ✅ WHAT JUST HAPPENED?
   We wrapped <App /> in <FinanceProvider>.
   Now EVERY component in the app can access transactions
   and budget data by calling useTransactions() or useBudget().
   No prop drilling needed!
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
