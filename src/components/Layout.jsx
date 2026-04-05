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
    if (path === '/transactions' && location.pathname === '/transactions/new') return false;
    return location.pathname === path;
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-40 h-screen w-60
          flex flex-col
          transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
        style={{ backgroundColor: '#111827' }}
      >
        {/* Brand */}
        <div className="px-5 py-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="flex items-center justify-between">
            <h1
              className="text-lg tracking-tight"
              style={{ fontFamily: 'var(--font-heading)', color: '#FFFFFF' }}
            >
              Hisaab
            </h1>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-1.5 rounded-lg transition-all"
              style={{ color: 'rgba(255,255,255,0.5)' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#FFFFFF'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
            >
              <FiX className="text-lg" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className="group flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-[0.8125rem]"
                style={{
                  fontFamily: 'var(--font-ui)',
                  backgroundColor: active ? 'rgba(255,255,255,0.1)' : 'transparent',
                  color: active ? '#FFFFFF' : 'rgba(255,255,255,0.65)',
                }}
                onMouseEnter={(e) => {
                  if (!active) {
                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.9)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!active) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.65)';
                  }
                }}
              >
                <Icon className="text-base" />
                <span className="font-medium">{item.label}</span>
                {active && (
                  <span className="ml-auto w-0.5 h-3.5 rounded-full" style={{ backgroundColor: '#FFFFFF' }} />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Dark Mode Toggle */}
        <div className="px-5 py-3" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <button
            onClick={toggleDarkMode}
            className="flex items-center gap-3 w-full px-3 py-2 rounded-lg transition-all duration-200 text-sm"
            style={{ fontFamily: 'var(--font-ui)', color: 'rgba(255,255,255,0.55)' }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#FFFFFF'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}
          >
            {darkMode ? <FiSun /> : <FiMoon />}
            <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 backdrop-blur-[2px]"
          style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main */}
      <div className="flex-1 pb-16 lg:pb-0">
        {/* Toolbar */}
        <div className="flex items-center justify-between px-3 sm:px-4 pt-3 pb-1 max-w-6xl mx-auto">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg transition-colors"
            style={{ color: darkMode ? '#94A3B8' : '#6B7280' }}
          >
            <FiMenu className="text-lg" />
          </button>
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg transition-colors"
            style={{ color: darkMode ? '#94A3B8' : '#6B7280' }}
          >
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>
        </div>

        <main className="px-4 pb-4 md:px-6 md:pb-6 lg:px-8 lg:pb-8 max-w-6xl mx-auto">
          {children}
        </main>
      </div>

      {/* Bottom Nav */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-20 lg:hidden backdrop-blur-sm px-1 sm:px-2 safe-area-bottom"
        style={{
          backgroundColor: darkMode ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)',
          borderTop: darkMode ? '1px solid #334155' : '1px solid #E5E7EB',
          paddingTop: '0.375rem',
          paddingBottom: 'max(0.375rem, env(safe-area-inset-bottom, 0px))',
        }}
      >
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className="flex flex-col items-center gap-0.5 px-2 sm:px-3 py-1.5 rounded-lg transition-colors duration-200"
                style={{
                  color: active
                    ? (darkMode ? '#F1F5F9' : '#1A1A2E')
                    : (darkMode ? '#64748B' : '#9CA3AF'),
                }}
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
