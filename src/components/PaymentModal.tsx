import Modal from './Modal';
import { CreditCard, Landmark, Wallet } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PaymentModal = ({ isOpen, onClose }: PaymentModalProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Payment Options">
      <div className="payment-options-list">
        <div className="payment-group">
          <label>Cards & Net Banking</label>
          <div className="payment-item">
            <CreditCard size={20} />
            <span>Debit / Credit Card</span>
          </div>
          <div className="payment-item">
            <Landmark size={20} />
            <span>Net Banking</span>
          </div>
        </div>

        <div className="payment-group mt-md">
          <label>Wallets</label>
          <div className="payment-item">
            <Wallet size={20} />
            <span>Paytm / Mobikwik</span>
          </div>
        </div>

        <div className="payment-group mt-md">
          <label>UPI Payments (India)</label>
          <div className="upi-grid">
            <div className="upi-item">
              <div className="upi-icon gpay">G</div>
              <span>GPay</span>
            </div>
            <div className="upi-item">
              <div className="upi-icon phonepe">P</div>
              <span>PhonePe</span>
            </div>
            <div className="upi-item">
              <div className="upi-icon paytm">Py</div>
              <span>Paytm</span>
            </div>
            <div className="upi-item">
              <div className="upi-icon bhim">B</div>
              <span>BHIM</span>
            </div>
          </div>
        </div>
      </div>
      
      <button className="btn-primary w-full mt-xl" onClick={onClose}>
        Proceed to Pay
      </button>
    </Modal>
  );
};

export default PaymentModal;
