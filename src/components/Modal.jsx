import React from 'react';
import ReactDOM from 'react-dom';

const Modal = ({ isOpen, onClose, children }) => {
    if (!isOpen) return null;

    // Render outside the parent DOM hierarchy (into body)
    return ReactDOM.createPortal(
        <div style={overlayStyle} onClick={onClose}>
            {/* stopPropagation needed if you don't want clicks inside modal to close it */}
            <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
                {children}
                <button onClick={onClose} style={{ marginTop: '10px' }}>Close</button>
            </div>
        </div>,
        document.body
    );
};

// Basic inline styles for demo
const overlayStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center'
};

const modalStyle = {
    background: 'white', padding: '20px', borderRadius: '5px', minWidth: '300px'
};

export default Modal;