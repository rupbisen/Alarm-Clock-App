import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Fingerprint, Info, Tag } from 'lucide-react';
import Switch from '../../components/Switch';
import PricingModal from '../../components/PricingModal';
import PaymentModal from '../../components/PaymentModal';

const HeavySleeperScreen = () => {
  const navigate = useNavigate();
  const [enabled, setEnabled] = useState(false);
  const [challenge, setChallenge] = useState('puzzle');
  const [isPricingOpen, setIsPricingOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  const handleToggle = (val: boolean) => {
    setEnabled(val);
    if (val) {
      setIsPaymentOpen(true);
    }
  };

  const handlePaymentClose = () => {
    setIsPaymentOpen(false);
    setEnabled(false);
  };

  return (
    <div className="page-container animate-fade-in premium-detail-page">
      <div className="detail-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ChevronLeft size={32} />
        </button>
      </div>

      <div className="detail-content centered">
        <div className="detail-icon-box orange large">
          <Fingerprint size={64} />
        </div>
        
        <h1>Heavy Sleeper Alarms</h1>
        <p className="detail-description">
          Choose from below options how do you want to wake up
        </p>

        {!enabled ? (
          <div className="trial-info-banner orange animate-fade-in">
            <Info size={18} />
            <span>Your 7 day trial starts once you enable</span>
            <button className="btn-premium-highlight sm-btn mt-md" onClick={() => setIsPricingOpen(true)}>
              <Tag size={16} />
              <span>See Pricing</span>
            </button>
          </div>
        ) : (
          <div className="trial-activation-msg orange animate-slide-up">
            <Info size={16} />
            <span>Your 7-Day Free Trial for Heavy Sleeper has started!</span>
          </div>
        )}

        <div className="detail-toggle-container">
          <span className="toggle-label">Enable Challenges</span>
          <Switch checked={enabled} onChange={handleToggle} />
        </div>

        <div className="detail-options">
          <div className="option-group centered">
            <label>Choose Your Challenge</label>
            <div className="challenge-grid">
              {[
                { id: 'qr', label: 'QR Scan' },
                { id: 'steps', label: 'Steps' },
                { id: 'puzzle', label: 'Math Puzzle' },
                { id: 'captcha', label: 'Captcha' }
              ].map(item => (
                <button 
                  key={item.id}
                  className={`challenge-btn ${challenge === item.id ? 'active' : ''}`}
                  onClick={() => setChallenge(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          
          <p className="option-hint">
            You must complete the selected challenge to dismiss your alarm. No more oversleeping!
          </p>
        </div>
      </div>

      <PricingModal 
        isOpen={isPricingOpen} 
        onClose={() => setIsPricingOpen(false)} 
        onMakePayment={() => setIsPaymentOpen(true)}
      />
      <PaymentModal 
        isOpen={isPaymentOpen} 
        onClose={handlePaymentClose} 
      />
    </div>
  );
};

export default HeavySleeperScreen;
