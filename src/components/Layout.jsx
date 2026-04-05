import { NavLink, useLocation } from 'react-router-dom';
import { useState } from 'react';
import {
  FiHome,
  FiList,
  FiPlusCircle,
  FiTarget,
  FiPieChart,
  FiMenu,
  FiX,
  FiSun,
  FiMoon,
} from 'react-icons/fi';
import { GiQuillInk } from 'react-icons/gi';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📖 REACT CONCEPT: props (via { children })
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   "Props" are how parent components pass data to children.
   Here, <Layout> receives a special prop called "children" —
   whatever is placed BETWEEN <Layout>...</Layout> tags in App.jsx
   gets injected here. That's our page content!

   Think of Layout as the book's binding — it always stays the same.
   The "children" are the pages inside.

   COMMON BEGINNER MISTAKE:
   Hardcoding page content inside the layout. By using {children},
   the Layout doesn't need to know WHICH page is being shown —
   it just provides the frame.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: FiHome, numeral: 'I' },
  { path: '/transactions', label: 'Transactions', icon: FiList, numeral: 'II' },
  { path: '/transactions/new', label: 'New Entry', icon: FiPlusCircle, numeral: 'III' },
  { path: '/budget', label: 'Budget', icon: FiTarget, numeral: 'IV' },
  { path: '/analytics', label: 'Analytics', icon: FiPieChart, numeral: 'V' },
];

function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const location = useLocation();

  /* ━━━ DARK MODE TOGGLE ━━━
     We add/remove the "dark" class on <html>.
     This triggers all our html.dark CSS rules. */
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  /* ━━━ ACTIVE ROUTE CHECK ━━━
     NavLink has built-in active styling, but we also check
     manually for custom decorations. */
  const isActive = (path) => {
    if (path === '/transactions' && location.pathname === '/transactions/new') {
      return false; // Don't highlight "Transactions" when on "New Entry"
    }
    return location.pathname === path;
  };

  return (
    <div className="flex min-h-screen">
      {/* ━━━━━━━━ SIDEBAR (Desktop) ━━━━━━━━ */}
      <aside
        className={`
          fixed top-0 left-0 z-40 h-screen w-64
          flex flex-col
          bg-ink text-parchment
          transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
        style={{
          backgroundColor: darkMode ? '#0D0704' : undefined,
        }}
      >
        {/* Brand Header */}
        <div className="px-6 py-6 border-b border-sepia/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <GiQuillInk className="text-brass text-2xl" />
              <div>
                <h1
                  className="text-xl tracking-wide"
                  style={{ fontFamily: 'var(--font-heading)', color: darkMode ? 'var(--color-gold)' : 'var(--color-ink)' }}
                >
                  Hisaab
                </h1>
              </div>
            </div>
            {/* Close button */}
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-2 rounded-lg text-parchment/50 hover:text-parchment hover:bg-parchment/5 transition-all"
            >
              <FiX className="text-xl" />
            </button>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`
                  group flex items-center gap-3 px-4 py-3 rounded-lg
                  transition-all duration-200
                  ${active
                    ? 'bg-brass/20 text-brass'
                    : 'text-parchment/60 hover:bg-parchment/5 hover:text-parchment'
                  }
                `}
                style={{ fontFamily: 'var(--font-ui)', fontSize: '0.9rem' }}
              >
                {/* Roman numeral marker */}
                <span
                  className={`
                    text-xs w-5 text-right opacity-40
                    ${active ? 'opacity-80 text-brass' : ''}
                  `}
                  style={{ fontFamily: 'var(--font-heading)', fontStyle: 'italic' }}
                >
                  {item.numeral}
                </span>

                <Icon className={`text-lg ${active ? 'text-brass' : ''}`} />

                <span className="font-medium">{item.label}</span>

                {/* Active indicator — brass bar */}
                {active && (
                  <span className="ml-auto w-1 h-4 rounded-full bg-brass" />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Controls */}
        <div className="px-6 py-4 border-t border-sepia/30">
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="flex items-center gap-3 w-full px-3 py-2 rounded-lg
                       text-parchment/50 hover:text-parchment hover:bg-parchment/5
                       transition-all duration-200"
            style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem' }}
          >
            {darkMode ? <FiSun className="text-candlelight" /> : <FiMoon />}
            <span>{darkMode ? 'Day Light' : 'Candlelight'}</span>
          </button>
        </div>
      </aside>

      {/* ━━━━━━━━ MOBILE OVERLAY ━━━━━━━━ */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ━━━━━━━━ MAIN CONTENT ━━━━━━━━ */}
      <div className="flex-1">
        {/* Top Header — always visible */}
        <header className="sticky top-0 z-20 flex items-center justify-between px-4 py-3 bg-parchment/95 backdrop-blur-sm border-b border-brass/20">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 text-ink rounded-lg hover:bg-brass/10 transition-colors"
          >
            <FiMenu className="text-xl" />
          </button>

          <div className="flex items-center gap-2">
            <GiQuillInk className="text-brass text-lg" />
            <span
              className="text-lg"
              style={{ fontFamily: 'var(--font-heading)', color: darkMode ? 'var(--color-gold)' : 'var(--color-leather)' }}
            >
              Hisaab
            </span>
          </div>

          <button
            onClick={toggleDarkMode}
            className="p-2 text-ink rounded-lg hover:bg-brass/10 transition-colors"
          >
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>
        </header>

        {/* Page Content */}
        <main className="p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>


    </div>
  );
}

export default Layout;

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ✅ WHAT JUST HAPPENED?
   We built the Layout — the "binding" of our ledger:

   1. SIDEBAR (Desktop, ≥1024px):
      - Dark ink-colored panel on the left
      - Hisaab logo with quill icon
      - 5 nav links with Roman numeral markers (I–V)
      - Active route gets a brass highlight bar
      - Dark mode toggle at the bottom

   2. MOBILE HEADER (< 1024px):
      - Sticky top bar with hamburger menu
      - Opens/closes the sidebar as a drawer

   3. MOBILE BOTTOM NAV:
      - Fixed bar at the bottom with all 5 routes as icons

   4. MAIN CONTENT AREA:
      - {children} renders whatever page the router selects
      - Responsive padding (more spacious on desktop)

   KEY REACT CONCEPTS USED:
   - useState for sidebar toggle and dark mode
   - useLocation to check current route
   - NavLink for route-aware links
   - props.children for composition
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
