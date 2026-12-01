import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEscapeKey } from '../../../hooks/useEscapeKey';
import './Modal.css';

interface ModalProps {
  ariaLabel: string;
  closeAriaLabel: string;
  onClose: () => void;
  children: ReactNode;
}

export function Modal({ ariaLabel, closeAriaLabel, onClose, children }: ModalProps) {
  useEscapeKey(true, onClose);

  return (
    <div className="modal-backdrop" onMouseDown={onClose} role="presentation">
      <motion.section
        className="detail-modal"
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12 }}
        onMouseDown={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
      >
        <button
          type="button"
          className="modal-close icon-button"
          onClick={onClose}
          aria-label={closeAriaLabel}
        >
          <X size={18} />
        </button>
        {children}
      </motion.section>
    </div>
  );
}
