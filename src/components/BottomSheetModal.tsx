import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import './BottomSheetModal.css';

interface BottomSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const BottomSheetModal = ({ isOpen, onClose, title, children }: BottomSheetModalProps) => {
  const [render, setRender] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      setRender(true);
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    } else {
      setTimeout(() => setRender(false), 300); // Wait for animation
      document.body.style.overflow = '';
    }
  }, [isOpen]);

  if (!render) return null;

  return (
    <div className={`modal-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}>
      <div 
        className={`bottom-sheet ${isOpen ? 'open' : ''}`} 
        onClick={e => e.stopPropagation()}
      >
        <div className="sheet-header">
          <h2>{title}</h2>
          <button className="btn-icon" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        <div className="sheet-content">
          {children}
        </div>
      </div>
    </div>
  );
};

export default BottomSheetModal;
