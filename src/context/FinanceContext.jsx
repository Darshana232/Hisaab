import { createContext, useState, useEffect, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📖 REACT CONCEPT: CONTEXT API (The Full Picture)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   In Phase 1 we created a Context — an empty broadcast channel.
   Now we're building the PROVIDER — the thing that actually puts
   data ON the channel.

   THE THREE PIECES OF CONTEXT:
   1. createContext()    → creates the channel (done in Phase 1)
   2. <Context.Provider> → wraps the app, broadcasts data
   3. useContext()       → any component "tunes in" to receive data

   WHY NOT JUST PASS PROPS?
   Our transaction data is needed by Dashboard, Transactions, Budget,
   Analytics — that's 4+ components at different depths. Without
   Context, we'd need:
     App → Layout → Dashboard → SummaryCard → props.transactions
   That's "prop drilling" — messy, fragile, and annoying.

   With Context, ANY component can import useContext(FinanceContext)
   and immediately access the data. Like a radio broadcast!

   COMMON BEGINNER MISTAKE:
   Creating multiple Contexts when one will do. For this app, ONE
   FinanceContext is enough — it holds transactions, budget, and 
   all CRUD functions. Splitting too early adds unnecessary complexity.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export const FinanceContext = createContext(null);

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📖 REACT CONCEPT: localStorage PERSISTENCE
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   React state lives in MEMORY — it vanishes when you refresh
   the page. For a finance app, that's unacceptable!

   localStorage is a browser API that stores key-value pairs
   ON DISK. Data survives page refreshes, browser restarts,
   and even system reboots.

   OUR STRATEGY:
   1. On first load → read from localStorage (if data exists)
   2. On every state change → write the new state TO localStorage
   
   This creates a simple persistence layer with zero backend needed.

   COMMON BEGINNER MISTAKE:
   Forgetting that localStorage only stores STRINGS.
   You must JSON.stringify() when saving and JSON.parse() when reading.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

// Helper: Read from localStorage with a fallback default
function loadFromStorage(key, defaultValue) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
  } catch (error) {
    console.error(`Error reading localStorage key "${key}":`, error);
    return defaultValue;
  }
}

// Helper: Write to localStorage
function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing localStorage key "${key}":`, error);
  }
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📖 REACT CONCEPT: useCallback
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   When we pass functions as props or through Context, React creates
   a NEW function reference on every render. This can cause child
   components to re-render unnecessarily.

   useCallback MEMOIZES the function — it returns the SAME reference
   unless its dependencies change. Think of it as React's way of
   saying "don't recreate this function, the old one is fine."

   WHEN TO USE:
   - Functions passed through Context (like our CRUD operations)
   - Functions passed as props to child components that use React.memo
   
   WHEN NOT TO USE:
   - Simple event handlers in the same component (no benefit)
   - Functions that change on every render anyway

   COMMON BEGINNER MISTAKE:
   Wrapping EVERY function in useCallback. It has a small overhead
   itself, so only use it when you're passing functions DOWN and
   want to prevent unnecessary re-renders.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📖 REACT CONCEPT: useEffect
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   useEffect is how React handles SIDE EFFECTS — things that happen
   OUTSIDE React's normal render cycle:
   - Saving to localStorage ← we use this one
   - Fetching from an API
   - Setting up event listeners
   - Updating the document title

   useEffect takes two arguments:
   1. A function to run (the "effect")
   2. A dependency array — tells React WHEN to re-run:
      - []          → run once (on mount)
      - [stateVar]  → run whenever stateVar changes
      - (nothing)   → run on every render (usually a mistake!)

   COMMON BEGINNER MISTAKE:
   Missing the dependency array → effect runs on EVERY render,
   causing infinite loops if the effect updates state.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export function FinanceProvider({ children }) {
  // ── STATE: Transactions ──
  // Load from localStorage on first render, fallback to empty array
  const [transactions, setTransactions] = useState(() =>
    loadFromStorage('hisaab_transactions', [])
  );

  // ── STATE: Monthly Budget ──
  const [budget, setBudgetState] = useState(() =>
    loadFromStorage('hisaab_budget', 0)
  );

  // ── PERSIST: Save transactions to localStorage whenever they change ──
  useEffect(() => {
    saveToStorage('hisaab_transactions', transactions);
  }, [transactions]); // ← dependency: only runs when `transactions` changes

  // ── PERSIST: Save budget to localStorage whenever it changes ──
  useEffect(() => {
    saveToStorage('hisaab_budget', budget);
  }, [budget]);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // CRUD OPERATIONS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  /**
   * Add a new transaction.
   * We generate a UUID so each transaction has a unique identifier.
   * The `id` is critical for updating and deleting specific entries.
   *
   * @param {Object} transaction - { title, amount, category, type, date, notes, recurring }
   */
  const addTransaction = useCallback((transaction) => {
    const newTransaction = {
      ...transaction,
      id: uuidv4(),
      amount: parseFloat(transaction.amount),
      date: transaction.date || new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
    };

    // The UPDATER FUNCTION pattern: (prev) => [...prev, newItem]
    // This ensures we always work with the LATEST state,
    // even if multiple updates happen rapidly.
    setTransactions((prev) => [newTransaction, ...prev]);
  }, []); // Empty deps = function never changes (it doesn't use any external values)

  /**
   * Update an existing transaction by its ID.
   * We use .map() to create a NEW array — never mutate state directly in React!
   *
   * WHY NOT MUTATE?
   * React detects state changes by REFERENCE comparison.
   * If you modify the existing array, React sees the same reference
   * and doesn't re-render. Creating a new array = new reference = re-render.
   */
  const updateTransaction = useCallback((id, updatedFields) => {
    setTransactions((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, ...updatedFields, amount: parseFloat(updatedFields.amount ?? t.amount) }
          : t
      )
    );
  }, []);

  /**
   * Delete a transaction by its ID.
   * .filter() returns a NEW array with the item removed.
   */
  const deleteTransaction = useCallback((id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }, []);

  /**
   * Set the monthly budget.
   * Simple setter — just updates the number.
   */
  const setBudget = useCallback((amount) => {
    setBudgetState(parseFloat(amount) || 0);
  }, []);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // THE VALUE WE BROADCAST
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // Everything inside `value` is available to ANY component
  // that calls useContext(FinanceContext)
  const value = {
    // State
    transactions,
    budget,
    // CRUD operations
    addTransaction,
    updateTransaction,
    deleteTransaction,
    setBudget,
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ✅ WHAT JUST HAPPENED?
   We built the BRAIN of our app — FinanceProvider:

   1. STATE INITIALIZATION:
      - transactions loaded from localStorage (or empty [])
      - budget loaded from localStorage (or 0)

   2. PERSISTENCE (useEffect):
      - Every time transactions change → saved to localStorage
      - Every time budget changes → saved to localStorage
      - Data survives page refreshes!

   3. CRUD FUNCTIONS (useCallback):
      - addTransaction → creates a new entry with UUID
      - updateTransaction → updates a specific entry by ID
      - deleteTransaction → removes an entry by ID
      - setBudget → sets the monthly budget number

   4. BROADCAST (Context.Provider):
      - All state + functions are passed as `value`
      - Any child component can "tune in" with useContext()

   KEY PATTERNS TO REMEMBER:
   - NEVER mutate state directly (use spread operator or .map/.filter)
   - Use updater functions (prev => ...) for state based on previous value
   - localStorage only stores strings, so JSON.stringify/parse
   - useCallback for functions passed through Context
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
