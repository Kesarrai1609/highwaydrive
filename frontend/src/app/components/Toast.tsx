import { CheckCircle2, XCircle, AlertCircle, X } from 'lucide-react';
import { useState, useEffect } from 'react';

interface ToastProps {
  type: 'success' | 'error' | 'warning';
  message: string;
  onClose: () => void;
}

export const Toast = ({ type, message, onClose }: ToastProps) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-accent" />,
    error: <XCircle className="w-5 h-5 text-destructive" />,
    warning: <AlertCircle className="w-5 h-5 text-yellow-500" />
  };

  const backgrounds = {
    success: 'bg-accent/10 border-accent',
    error: 'bg-destructive/10 border-destructive',
    warning: 'bg-yellow-100 border-yellow-500'
  };

  return (
    <div
      className={`fixed bottom-4 right-4 max-w-md bg-card border-l-4 rounded-lg shadow-lg p-4 flex items-start gap-3 z-50 ${backgrounds[type]}`}
    >
      {icons[type]}
      <p className="flex-1 text-sm">{message}</p>
      <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
