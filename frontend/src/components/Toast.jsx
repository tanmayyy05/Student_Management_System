import { createContext, useContext, useMemo, useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState(null);

  const value = useMemo(() => ({
    showToast: (message, tone = 'success') => {
      setToast({ message, tone });
      window.setTimeout(() => setToast(null), 3500);
    }
  }), []);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {toast ? (
        <div className="fixed right-4 top-4 z-50 flex max-w-sm items-center gap-3 rounded-md border border-slate-200 bg-white px-4 py-3 text-sm shadow-soft">
          {toast.tone === 'success' ? <CheckCircle2 className="h-5 w-5 text-success" /> : <XCircle className="h-5 w-5 text-danger" />}
          <span className="font-medium text-ink">{toast.message}</span>
        </div>
      ) : null}
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
