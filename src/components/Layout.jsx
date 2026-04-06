import { NavLink, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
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
    <div className="flex min-h-screen overflow-x-hidden">
      {/* Sidebar - Fixed on mobile, Permanent on large screens */}
      <aside
        className={`
          fixed top-0 left-0 z-40 h-screen w-64
          flex flex-col
          transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:h-auto
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
        style={{ backgroundColor: '#111827' }}
      >
        {/* Brand */}
        <div className="px-6 py-6" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="flex items-center justify-between">
            <h1
              className="text-xl font-bold tracking-tight"
              style={{ fontFamily: 'var(--font-heading)', color: '#FFFFFF' }}
            >
              Hisaab
            </h1>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-1.5 rounded-lg transition-all lg:hidden"
              style={{ color: 'rgba(255,255,255,0.5)' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#FFFFFF'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
            >
              <FiX className="text-xl" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto custom-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className="group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-[0.875rem]"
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
                <Icon className="text-lg" />
                <span className="font-semibold">{item.label}</span>
                {active && (
                  <span className="ml-auto w-1 h-4 rounded-full" style={{ backgroundColor: '#FFFFFF' }} />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Dark Mode Toggle - Sidebar Bottom */}
        <div className="px-6 py-4" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <button
            onClick={toggleDarkMode}
            className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl transition-all duration-200 text-sm"
            style={{ fontFamily: 'var(--font-ui)', color: 'rgba(255,255,255,0.55)' }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#FFFFFF'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}
          >
            {darkMode ? <FiSun /> : <FiMoon />}
            <span className="font-medium">{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>
      </aside>

      {/* Overlay - Mobile Only */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 backdrop-blur-[2px] lg:hidden"
          style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0 bg-transparent">
        {/* Top Navbar / Mobile Header */}
        <header className="sticky top-0 z-20 backdrop-blur-md px-4 py-3 sm:px-6 flex items-center justify-between lg:justify-end">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-xl transition-colors lg:hidden active:scale-95"
            style={{ 
              color: darkMode ? '#94A3B8' : '#6B7280',
              backgroundColor: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'
            }}
          >
            <FiMenu className="text-xl" />
          </button>
          
          <div className="flex items-center gap-2">
            {/* Desktop Quick Header Elements */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl transition-all active:scale-95 hover:bg-black/5 dark:hover:bg-white/5"
              style={{ color: darkMode ? '#94A3B8' : '#6B7280' }}
            >
              {darkMode ? <FiSun className="text-xl" /> : <FiMoon className="text-xl" />}
            </button>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-1 px-4 py-2 md:px-8 md:py-6 lg:px-12 lg:py-8 max-w-7xl mx-auto w-full">
          {children}
        </main>

        <div className="h-20 lg:hidden" /> {/* Tab Bar Spacer for Mobile */}
      </div>

      {/* Bottom Tab Bar - Mobile Only */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-20 lg:hidden backdrop-blur-lg px-2 safe-area-bottom shadow-[0_-8px_30px_rgb(0,0,0,0.04)]"
        style={{
          backgroundColor: darkMode ? 'rgba(15,23,42,0.85)' : 'rgba(255,255,255,0.85)',
          borderTop: darkMode ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.05)',
          paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom, 0px))',
          paddingTop: '0.75rem'
        }}
      >
        <div className="flex items-center justify-around max-w-lg mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className="flex flex-col items-center gap-1 px-4 py-1 relative"
                style={{
                  color: active
                    ? (darkMode ? '#FFFFFF' : '#111827')
                    : (darkMode ? '#64748B' : '#9CA3AF'),
                }}
              >
                <Icon className="text-xl" />
                <span
                  className="text-[10px] font-bold tracking-tight"
                  style={{ fontFamily: 'var(--font-ui)' }}
                >
                  {item.label === 'New Entry' ? 'Add' : item.label}
                </span>
                {active && (
                  <motion.div 
                    layoutId="bottomNavDot"
                    className="absolute -top-1 w-1 h-1 rounded-full"
                    style={{ backgroundColor: active ? (darkMode ? '#FFFFFF' : '#111827') : 'transparent' }}
                  />
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default Layout;
