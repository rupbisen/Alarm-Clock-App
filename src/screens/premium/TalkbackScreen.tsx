import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Mic, Info, Tag } from 'lucide-react';
import Switch from '../../components/Switch';
import PricingModal from '../../components/PricingModal';
import PaymentModal from '../../components/PaymentModal';

const TalkbackScreen = () => {
  const navigate = useNavigate();
  const [enabled, setEnabled] = useState(false);
  const [voice, setVoice] = useState('female');
  const [message, setMessage] = useState('Time to wake up!');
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
        <div className="detail-icon-box green large">
          <Mic size={64} />
        </div>
        
        <h1>Talkback Alarm</h1>
        <p className="detail-description">
          Alarm will call out time to wake you
        </p>

        {!enabled ? (
          <div className="trial-info-banner green animate-fade-in">
            <Info size={18} />
            <span>Your 7 day trial starts once you enable</span>
            <button className="btn-premium-highlight sm-btn mt-md" onClick={() => setIsPricingOpen(true)}>
              <Tag size={16} />
              <span>See Pricing</span>
            </button>
          </div>
        ) : (
          <div className="trial-activation-msg green animate-slide-up">
            <Info size={16} />
            <span>Your 7-Day Free Trial for Talkback has started!</span>
          </div>
        )}

        <div className="detail-toggle-container">
          <span className="toggle-label">Enable Talkback</span>
          <Switch checked={enabled} onChange={handleToggle} />
        </div>

        <div className="detail-options">
          <div className="option-group centered">
            <label>Select Voice</label>
            <div className="voice-selector">
              <button 
                className={`voice-btn ${voice === 'male' ? 'active' : ''}`}
                onClick={() => setVoice('male')}
              >
                Male
              </button>
              <button 
                className={`voice-btn ${voice === 'female' ? 'active' : ''}`}
                onClick={() => setVoice('female')}
              >
                Female
              </button>
            </div>
          </div>

          <div className="option-group centered mt-lg">
            <label>Custom Message</label>
            <textarea 
              className="native-textarea" 
              maxLength={140}
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Type your wake-up message..."
            />
            <span className="char-count">{message.length}/140</span>
          </div>
          
          <p className="option-hint">
            The app will speak the current time followed by your custom message when the alarm goes off.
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

export default TalkbackScreen;
