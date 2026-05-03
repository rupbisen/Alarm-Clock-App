import { useState } from 'react';
import { useStore } from '../store/useStore';
import { ChevronRight, Calendar, Moon, Crown, Fingerprint, Mic, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PricingModal from '../components/PricingModal';
import PaymentModal from '../components/PaymentModal';
import './PremiumScreen.css';

const PremiumScreen = () => {
  const { trialStartDate } = useStore();
  const navigate = useNavigate();
  const [isPricingOpen, setIsPricingOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  const getTrialDaysLeft = () => {
    if (!trialStartDate) return 7;
    const daysPassed = Math.floor((Date.now() - trialStartDate) / (1000 * 60 * 60 * 24));
    return Math.max(0, 7 - daysPassed);
  };

  const handleNav = (path: string) => {
    navigate(`/premium/${path}`);
  };

  const handleSeePricing = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPricingOpen(true);
  };

  return (
    <div className="page-container animate-fade-in premium-container">
      <div className="page-header centered">
        <h1>Premium Features</h1>
        <p className="subtitle">Enhance your wake-up experience</p>
      </div>

      <div className="card premium-hero-card">
        <div className="premium-hero-content">
          <div className="crown-container">
            <Crown size={48} className="crown-icon" />
          </div>
          <h2>Unlock Full Potential</h2>
          
          {trialStartDate ? (
            <div className="trial-badge">
              <span className="days">{getTrialDaysLeft()}</span>
              <span className="label">Days Left in Trial</span>
            </div>
          ) : (
            <div className="trial-offer">
              <p>Experience all premium features for free for 7 days.</p>
              
              <div className="hero-actions mt-lg">
                <button className="btn-primary" onClick={() => navigate('/auth')}>
                  <UserPlus size={18} />
                  <span>Create Account</span>
                </button>
                <button className="btn-secondary" onClick={handleSeePricing}>
                  See Pricing
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="premium-menu-grid">
        <div className="premium-card-item" onClick={() => handleNav('sleep-cycle')}>
          <div className="icon-box blue">
            <Moon size={32} />
          </div>
          <h3>Sleep Cycle</h3>
          <p>Smart wake-up</p>
          <ChevronRight size={20} className="arrow" />
        </div>

        <div className="premium-card-item" onClick={() => handleNav('heavy-sleeper')}>
          <div className="icon-box orange">
            <Fingerprint size={32} />
          </div>
          <h3>Heavy Sleeper</h3>
          <p>Morning challenges</p>
          <ChevronRight size={20} className="arrow" />
        </div>

        <div className="premium-card-item" onClick={() => handleNav('talkback')}>
          <div className="icon-box green">
            <Mic size={32} />
          </div>
          <h3>Talkback</h3>
          <p>Voice assistant</p>
          <ChevronRight size={20} className="arrow" />
        </div>

        <div className="premium-card-item" onClick={() => handleNav('calendar')}>
          <div className="icon-box red">
            <Calendar size={32} />
          </div>
          <h3>Calendar</h3>
          <p>Schedule sync</p>
          <ChevronRight size={20} className="arrow" />
        </div>
      </div>

      {isPricingOpen && (
        <PricingModal 
          isOpen={isPricingOpen} 
          onClose={() => setIsPricingOpen(false)} 
          onMakePayment={() => setIsPaymentOpen(true)}
        />
      )}
      
      {isPaymentOpen && (
        <PaymentModal 
          isOpen={isPaymentOpen} 
          onClose={() => setIsPaymentOpen(false)} 
        />
      )}
    </div>
  );
};

export default PremiumScreen;
