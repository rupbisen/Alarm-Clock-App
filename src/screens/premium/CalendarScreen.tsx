import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Calendar, Info, Tag } from 'lucide-react';
import Switch from '../../components/Switch';
import PricingModal from '../../components/PricingModal';
import PaymentModal from '../../components/PaymentModal';

const CalendarScreen = () => {
  const navigate = useNavigate();
  const [enabled, setEnabled] = useState(false);
  const [provider, setProvider] = useState('gmail');
  const [summaryType, setSummaryType] = useState('day');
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
        <div className="detail-icon-box red large">
          <Calendar size={64} />
        </div>
        
        <h1>Calendar Integration</h1>
        <p className="detail-description">
          Integrate with your calendar to stay ahead of your schedule.
        </p>

        {!enabled ? (
          <div className="trial-info-banner red animate-fade-in">
            <Info size={18} />
            <span>Your 7 day trial starts once you enable</span>
            <button className="btn-premium-highlight sm-btn mt-md" onClick={() => setIsPricingOpen(true)}>
              <Tag size={16} />
              <span>See Pricing</span>
            </button>
          </div>
        ) : (
          <div className="trial-activation-msg red animate-slide-up">
            <Info size={16} />
            <span>Your 7-Day Free Trial for Calendar has started!</span>
          </div>
        )}

        <div className="detail-toggle-container">
          <span className="toggle-label">Enable Sync</span>
          <Switch checked={enabled} onChange={handleToggle} />
        </div>

        <div className="detail-options">
          <div className="option-group centered">
            <label>Choose Provider</label>
            <div className="provider-list">
              {[
                { id: 'gmail', label: 'Gmail' },
                { id: 'outlook', label: 'Outlook' },
                { id: 'apple', label: 'Apple' }
              ].map(p => (
                <button 
                  key={p.id}
                  className={`provider-btn ${provider === p.id ? 'active' : ''}`}
                  onClick={() => setProvider(p.id)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="option-group centered mt-lg">
            <label>Schedule Summary</label>
            <div className="summary-selector">
              {[
                { id: 'day', label: "Day's Schedule" },
                { id: 'month', label: "Month Summary" },
                { id: 'year', label: "Year Summary" }
              ].map(s => (
                <button 
                  key={s.id}
                  className={`summary-btn ${summaryType === s.id ? 'active' : ''}`}
                  onClick={() => setSummaryType(s.id)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
          
          <p className="option-hint">
            Get summary of your schedule to plan your day better.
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

export default CalendarScreen;
