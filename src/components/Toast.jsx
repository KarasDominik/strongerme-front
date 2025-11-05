import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle, XCircle, AlertCircle, X } from 'lucide-react';

const ToastContext = createContext(null);

export function useToast() {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast musi być użyty wewnątrz ToastProvider');
    }
    return context;
}

export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);

    const addToast = useCallback((message, type = 'info', duration = 4000) => {
        const id = self.crypto.randomUUID();
        setToasts(prev => [...prev, { id, message, type, duration }]);

        setTimeout(() => {
            setToasts(prev => prev.filter(toast => toast.id !== id));
        }, duration);
    }, []);

    const removeToast = useCallback((id) => {
        setToasts(prev => prev.filter(toast => toast.id !== id));
    }, []);

    const toast = {
        success: (message, duration) => addToast(message, 'success', duration),
        error: (message, duration) => addToast(message, 'error', duration),
        info: (message, duration) => addToast(message, 'info', duration),
        warning: (message, duration) => addToast(message, 'warning', duration),
    };

    return (
            <ToastContext.Provider value={toast}>
                {children}
                <ToastContainer toasts={toasts} removeToast={removeToast} />
            </ToastContext.Provider>
    );
}

function ToastContainer({ toasts, removeToast }) {
    return (
            <div style={{
                position: 'fixed',
                top: '20px',
                right: '20px',
                zIndex: 9999,
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                maxWidth: '400px',
            }}>
                {toasts.map(toast => (
                        <Toast
                                key={toast.id}
                                {...toast}
                                onClose={() => removeToast(toast.id)}
                        />
                ))}
            </div>
    );
}

function Toast({ message, type, onClose }) {
    const config = {
        success: {
            icon: CheckCircle,
            bg: '#10b981',
            color: '#fff',
        },
        error: {
            icon: XCircle,
            bg: '#ef4444',
            color: '#fff',
        },
        warning: {
            icon: AlertCircle,
            bg: '#f59e0b',
            color: '#fff',
        },
        info: {
            icon: AlertCircle,
            bg: '#3b82f6',
            color: '#fff',
        },
    };

    const { icon: Icon, bg, color } = config[type];

    return (
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '16px',
                backgroundColor: bg,
                color: color,
                borderRadius: '12px',
                boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
                minWidth: '300px',
                animation: 'slideIn 0.3s ease-out',
            }}>
                <Icon size={24} />
                <p style={{
                    flex: 1,
                    margin: 0,
                    fontSize: '14px',
                    fontWeight: '500',
                }}>
                    {message}
                </p>
                <button
                        onClick={onClose}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            color: color,
                            cursor: 'pointer',
                            padding: '4px',
                            display: 'flex',
                            alignItems: 'center',
                            opacity: 0.8,
                            transition: 'opacity 0.2s',
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                        onMouseLeave={(e) => e.currentTarget.style.opacity = 0.8}
                >
                    <X size={18} />
                </button>
                <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(400px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
            </div>
    );
}