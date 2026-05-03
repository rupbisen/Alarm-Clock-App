import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Moon, Info, Tag } from 'lucide-react';
import Switch from '../../components/Switch';
import PricingModal from '../../components/PricingModal';
import PaymentModal from '../../components/PaymentModal';

const SleepCycleScreen = () => {
  const navigate = useNavigate();
  const [enabled, setEnabled] = useState(false);
  const [time, setTime] = useState('07:00');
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
    // Automatically toggle off if payment modal is closed without completion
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
        <div className="detail-icon-box blue large">
          <Moon size={64} />
        </div>
        
        <h1>Sleep Cycle Alarm</h1>
        <p className="detail-description">
          Wake me up in light sleep latest by {time}
        </p>

        {!enabled ? (
          <div className="trial-info-banner animate-fade-in">
            <Info size={18} />
            <span>Your 7 day trial starts once you enable</span>
            <button className="btn-premium-highlight sm-btn mt-md" onClick={() => setIsPricingOpen(true)}>
              <Tag size={16} />
              <span>See Pricing</span>
            </button>
          </div>
        ) : (
          <div className="trial-activation-msg animate-slide-up">
            <Info size={16} />
            <span>Your 7-Day Free Trial for Sleep Cycle has started!</span>
          </div>
        )}

        <div className="detail-toggle-container">
          <span className="toggle-label">Enable Sleep Cycle</span>
          <Switch checked={enabled} onChange={handleToggle} color="success" />
        </div>

        <div className="detail-options">
          <div className="option-group centered">
            <label>Latest Wake-up Time</label>
            <div className="time-picker-wrapper">
              <input 
                type="time" 
                className="native-time-input" 
                value={time} 
                onChange={e => setTime(e.target.value)} 
              />
            </div>
          </div>
          
          <p className="option-hint">
            Smart wake-up will analyze your sleep and wake you up at the best moment within 30 minutes of your latest time.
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

export default SleepCycleScreen;
