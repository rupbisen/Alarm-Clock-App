import { useState, useEffect } from 'react';
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { 
  AlarmClock, Timer, Globe2, Crown, TimerReset, 
  Menu, X, Settings, Moon, Fingerprint, Mic, Calendar, User 
} from 'lucide-react';
import './Layout.css';

const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Close sidebar on route change
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="layout-wrapper">
      {/* Sidebar - Hidden by default */}
      <nav className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>Clock Menu</h2>
          <button className="btn-icon" onClick={() => setIsSidebarOpen(false)}>
            <X size={24} />
          </button>
        </div>
        
        <div className="sidebar-links">
          <NavLink to="/alarm" className="nav-item">
            <AlarmClock size={24} />
            <span>Alarm Clock</span>
          </NavLink>
          <NavLink to="/world-clock" className="nav-item">
            <Globe2 size={24} />
            <span>World Clock</span>
          </NavLink>
          <NavLink to="/stopwatch" className="nav-item">
            <TimerReset size={24} />
            <span>Stopwatch</span>
          </NavLink>
          <NavLink to="/timer" className="nav-item">
            <Timer size={24} />
            <span>Timer</span>
          </NavLink>

          <div className="sidebar-divider" />
          <div className="sidebar-section-label">Premium</div>
          
          <NavLink to="/premium/sleep-cycle" className="nav-item">
            <Moon size={20} className="text-blue" />
            <span>Sleep Cycle</span>
          </NavLink>
          <NavLink to="/premium/heavy-sleeper" className="nav-item">
            <Fingerprint size={20} className="text-orange" />
            <span>Heavy Sleeper</span>
          </NavLink>
          <NavLink to="/premium/talkback" className="nav-item">
            <Mic size={20} className="text-green" />
            <span>Talkback</span>
          </NavLink>
          <NavLink to="/premium/calendar" className="nav-item">
            <Calendar size={20} className="text-red" />
            <span>Calendar</span>
          </NavLink>

          <div className="sidebar-divider" />
          <NavLink to="/settings" className="nav-item">
            <Settings size={24} />
            <span>App Settings</span>
          </NavLink>
        </div>
      </nav>

      {/* Backdrop when sidebar is open */}
      {isSidebarOpen && (
        <div className="sidebar-backdrop" onClick={() => setIsSidebarOpen(false)} />
      )}

      <main className="main-content">
        <header className="top-bar">
          <button className="btn-icon" onClick={() => setIsSidebarOpen(true)}>
            <Menu size={24} />
          </button>
          
          <div className="top-bar-right">
            <button className="btn-signin" onClick={() => navigate('/auth')}>
              <User size={18} />
              <span>Sign In</span>
            </button>
          </div>
        </header>
        
        <div className="page-scroller">
          <Outlet />
        </div>
      </main>

      {/* Footer / Bottom Navigation */}
      <nav className="bottom-nav">
        <NavLink to="/alarm" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <AlarmClock size={24} />
          <span>Alarm</span>
        </NavLink>
        
        <NavLink to="/world-clock" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Globe2 size={24} />
          <span>World Clock</span>
        </NavLink>
        
        <NavLink to="/stopwatch" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <TimerReset size={24} />
          <span>Stopwatch</span>
        </NavLink>
        
        <NavLink to="/timer" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Timer size={24} />
          <span>Timer</span>
        </NavLink>
        
        <NavLink to="/premium" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Crown size={24} />
          <span>Premium</span>
        </NavLink>
      </nav>
    </div>
  );
};

export default Layout;
