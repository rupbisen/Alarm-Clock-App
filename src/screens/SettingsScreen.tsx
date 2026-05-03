import { useNavigate } from 'react-router-dom';
import { User, CreditCard, LogOut, ChevronRight } from 'lucide-react';
import './SettingsScreen.css';

const SettingsScreen = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (confirm("Are you sure you want to logout?")) {
      navigate('/auth');
    }
  };

  return (
    <div className="page-container animate-fade-in settings-page">
      <div className="page-header">
        <h1>App Settings</h1>
      </div>

      <div className="settings-section card">
        <div className="settings-item" onClick={() => navigate('/auth')}>
          <div className="settings-item-info">
            <div className="settings-icon-box blue">
              <User size={20} />
            </div>
            <span>Account</span>
          </div>
          <ChevronRight size={20} color="var(--text-secondary)" />
        </div>

        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-icon-box green">
              <CreditCard size={20} />
            </div>
            <span>Payment Options</span>
          </div>
          <ChevronRight size={20} color="var(--text-secondary)" />
        </div>

        <div className="settings-item no-border danger" onClick={handleLogout}>
          <div className="settings-item-info">
            <div className="settings-icon-box red">
              <LogOut size={20} />
            </div>
            <span>Logout</span>
          </div>
          <ChevronRight size={20} color="var(--text-secondary)" />
        </div>
      </div>
    </div>
  );
};

export default SettingsScreen;
