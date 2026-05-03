import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { X } from 'lucide-react';
import './Modal.css';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

const Modal = ({ isOpen, onClose, title, children }: ModalProps) => {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div 
      className="modal-overlay" 
      onClick={(e) => {
        // Only close if the overlay itself is clicked
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-content animate-modal-enter">
        <div className="modal-header">
          <h3>{title}</h3>
          <button 
            className="btn-icon" 
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
          >
            <X size={24} />
          </button>
        </div>
        <div className="modal-body no-scrollbar">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
