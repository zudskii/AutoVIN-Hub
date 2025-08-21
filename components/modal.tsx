import React from 'react';

interface ModalProps {
  isOpen: boolean;
  closeModal: () => void;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, closeModal, children }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay " onClick={closeModal}>
      <div className="modal-container ">
        <div className="modal-content ">{children}</div>
      </div>
    </div>
  );
};

export default Modal;