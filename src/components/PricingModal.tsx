import { useState } from 'react';
import Modal from './Modal';
import Switch from './Switch';
import { IndianRupee, ShieldCheck } from 'lucide-react';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onMakePayment: () => void;
}

const PricingModal = ({ isOpen, onClose, onMakePayment }: PricingModalProps) => {
  const [planType, setPlanType] = useState<'monthly' | 'annual'>('monthly');
  const [features, setFeatures] = useState({
    sleepCycle: true,
    heavySleeper: true,
    talkback: false,
    calendar: false
  });

  const featureLabels = [
    { id: 'sleepCycle', label: 'Sleep Cycle' },
    { id: 'heavySleeper', label: 'Heavy Sleeper' },
    { id: 'talkback', label: 'Talkback' },
    { id: 'calendar', label: 'Calendar' }
  ];

  const calculateTotal = () => {
    const activeCount = Object.values(features).filter(Boolean).length;
    let base = activeCount * 50;
    if (planType === 'annual') {
      return base * 10; // 10 months for annual (2 months free)
    }
    return base;
  };

  const toggleFeature = (id: string) => {
    setFeatures(prev => ({
      ...prev,
      [id]: !prev[id as keyof typeof features]
    }));
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Premium Plans">
      <div className="dynamic-pricing-container">
        <div className="pricing-total-header">
          <div className="total-label">Total Amount</div>
          <div className="total-value">
            <IndianRupee size={28} />
            <span>{calculateTotal()}</span>
            <small>{planType === 'monthly' ? '/mo' : '/yr'}</small>
          </div>
        </div>

        <div className="plan-type-selector mt-lg">
          <button 
            className={`plan-btn ${planType === 'monthly' ? 'active' : ''}`}
            onClick={() => setPlanType('monthly')}
          >
            Monthly
          </button>
          <button 
            className={`plan-btn ${planType === 'annual' ? 'active' : ''}`}
            onClick={() => setPlanType('annual')}
          >
            Annual <span className="discount-tag">Save 20%</span>
          </button>
        </div>

        <div className="feature-selection-list mt-xl">
          <label className="section-label">Select Features (₹50 each)</label>
          {featureLabels.map(item => (
            <div key={item.id} className="feature-select-item">
              <span>{item.label}</span>
              <Switch 
                checked={features[item.id as keyof typeof features]} 
                onChange={() => toggleFeature(item.id)} 
              />
            </div>
          ))}
        </div>

        <div className="pricing-footer mt-xl">
          <div className="security-note">
            <ShieldCheck size={16} />
            <span>Secure Checkout</span>
          </div>
          <button className="btn-primary w-full" onClick={() => {
            onClose();
            onMakePayment();
          }}>
            Make Payment
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default PricingModal;
