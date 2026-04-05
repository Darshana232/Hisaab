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

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: FiHome },
  { path: '/transactions', label: 'Transactions', icon: FiList },
  { path: '/transactions/new', label: 'New Entry', icon: FiPlusCircle },
  { path: '/budget', label: 'Budget', icon: FiTarget },
  { path: '/analytics', label: 'Analytics', icon: FiPieChart },
];

function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const location = useLocation();

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const isActive = (path) => {
    if (path === '/transactions' && location.pathname === '/transactions/new') {
      return false;
    }
    return location.pathname === path;
  };

  return (
    <div className="flex min-h-screen">
      {/* ── SIDEBAR (Drawer) ── */}
      <aside
        className={`
          fixed top-0 left-0 z-40 h-screen w-60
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
        <div className="px-5 py-5 border-b border-parchment/10">
          <div className="flex items-center justify-between">
            <h1
              className="text-lg tracking-wide"
              style={{ fontFamily: 'var(--font-heading)', color: darkMode ? 'var(--color-gold)' : 'var(--color-parchment)' }}
            >
              Hisaab
            </h1>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-1.5 rounded-lg text-parchment/40 hover:text-parchment hover:bg-parchment/5 transition-all"
            >
              <FiX className="text-lg" />
            </button>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`
                  group flex items-center gap-3 px-3 py-2.5 rounded-lg
                  transition-all duration-200 text-sm
                  ${active
                    ? 'bg-brass/15 text-brass'
                    : 'text-parchment/50 hover:bg-parchment/5 hover:text-parchment'
                  }
                `}
                style={{ fontFamily: 'var(--font-ui)' }}
              >
                <Icon className={`text-base ${active ? 'text-brass' : ''}`} />
                <span className="font-medium">{item.label}</span>
                {active && (
                  <span className="ml-auto w-0.5 h-3.5 rounded-full bg-brass" />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Controls */}
        <div className="px-5 py-3 border-t border-parchment/10">
          <button
            onClick={toggleDarkMode}
            className="flex items-center gap-3 w-full px-3 py-2 rounded-lg
                       text-parchment/40 hover:text-parchment hover:bg-parchment/5
                       transition-all duration-200 text-sm"
            style={{ fontFamily: 'var(--font-ui)' }}
          >
            {darkMode ? <FiSun className="text-candlelight" /> : <FiMoon />}
            <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>
      </aside>

      {/* ── MOBILE OVERLAY ── */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 backdrop-blur-[2px]"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── MAIN CONTENT ── */}
      <div className="flex-1 pb-16 lg:pb-0">
        {/* Top Header */}
        <header className="sticky top-0 z-20 flex items-center justify-between px-4 py-2.5 bg-parchment/95 backdrop-blur-sm border-b border-brass/15">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 text-ink rounded-lg hover:bg-brass/10 transition-colors"
          >
            <FiMenu className="text-lg" />
          </button>

          <span
            className="text-base font-semibold tracking-wide"
            style={{ fontFamily: 'var(--font-heading)', color: darkMode ? 'var(--color-gold)' : 'var(--color-leather)' }}
          >
            Hisaab
          </span>

          <button
            onClick={toggleDarkMode}
            className="p-2 text-ink rounded-lg hover:bg-brass/10 transition-colors"
          >
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>
        </header>

        {/* Page Content */}
        <main className="p-4 md:p-6 lg:p-8 max-w-6xl mx-auto">
          {children}
        </main>
      </div>

      {/* ── MOBILE BOTTOM NAV ── */}
      <nav className="fixed bottom-0 left-0 right-0 z-20 lg:hidden bg-parchment/95 dark:bg-ink/95 backdrop-blur-sm border-t border-brass/15 px-2 py-1.5 safe-area-pb">
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`
                  flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg
                  transition-colors duration-200
                  ${active
                    ? 'text-brass'
                    : 'text-sepia/50 hover:text-sepia'
                  }
                `}
              >
                <Icon className="text-lg" />
                <span
                  className="text-[10px] font-medium leading-none"
                  style={{ fontFamily: 'var(--font-ui)' }}
                >
                  {item.label === 'New Entry' ? 'Add' : item.label}
                </span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default Layout;
