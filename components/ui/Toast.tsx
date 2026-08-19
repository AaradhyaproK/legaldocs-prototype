'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle2, AlertCircle, Info, X, MessageSquare, ShieldCheck } from 'lucide-react';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type?: 'success' | 'error' | 'info' | 'sms';
  otpCode?: string;
  duration?: number;
}

interface ToastContextType {
  showToast: (toast: Omit<ToastMessage, 'id'>) => void;
  showSmsToast: (otp: string, phone?: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(({ title, description, type = 'info', otpCode, duration = 4000 }: Omit<ToastMessage, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 9);
    
    // Defer state update to next tick to ensure no conflict with concurrent render cycles
    setTimeout(() => {
      setToasts((prev) => [...prev, { id, title, description, type, otpCode, duration }]);

      if (duration > 0) {
        setTimeout(() => {
          removeToast(id);
        }, duration);
      }
    }, 0);
  }, [removeToast]);

  const showSmsToast = useCallback((otp: string, phone: string = '+91 98450 XXXXX') => {
    showToast({
      title: 'SMS from UIDAI (Govt of India)',
      description: `Your OTP for Aadhaar eSign on mudrank.in is ${otp}. Valid for 10 mins. Linked to ${phone}.`,
      type: 'sms',
      otpCode: otp,
      duration: 12000,
    });
  }, [showToast]);

  return (
    <ToastContext.Provider value={{ showToast, showSmsToast }}>
      {children}
      <div className="fixed top-5 right-5 z-50 flex flex-col gap-3 max-w-md w-full pointer-events-none px-4 sm:px-0">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto rounded-2xl p-4 shadow-xl border transition-all duration-300 transform translate-y-0 ${
              toast.type === 'sms'
                ? 'bg-amber-50/95 text-amber-950 border-amber-300 ring-2 ring-amber-400/30'
                : toast.type === 'success'
                ? 'bg-emerald-50/95 text-emerald-950 border-emerald-300'
                : toast.type === 'error'
                ? 'bg-red-50/95 text-red-950 border-red-300'
                : 'bg-white/95 text-slate-900 border-slate-200 shadow-lg'
            }`}
          >
            <div className="flex items-start gap-3">
              {toast.type === 'sms' ? (
                <div className="p-2 rounded-xl bg-amber-100 text-amber-800 shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
              ) : toast.type === 'success' ? (
                <div className="p-2 rounded-xl bg-emerald-100 text-emerald-800 shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
              ) : toast.type === 'error' ? (
                <div className="p-2 rounded-xl bg-red-100 text-red-800 shrink-0">
                  <AlertCircle className="w-5 h-5" />
                </div>
              ) : (
                <div className="p-2 rounded-xl bg-blue-100 text-blue-800 shrink-0">
                  <Info className="w-5 h-5" />
                </div>
              )}

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs tracking-tight">{toast.title}</h4>
                  <button
                    onClick={() => removeToast(toast.id)}
                    className="text-slate-400 hover:text-slate-700 transition-colors p-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                {toast.description && (
                  <p className="text-xs mt-1 text-slate-700 leading-relaxed font-sans">{toast.description}</p>
                )}
                {toast.otpCode && (
                  <div className="mt-2 flex items-center gap-2">
                    <span className="font-mono font-extrabold text-base tracking-widest text-amber-900 bg-amber-200/80 px-2.5 py-0.5 rounded-lg border border-amber-400/60 shadow-xs">
                      {toast.otpCode}
                    </span>
                    <span className="text-[11px] font-medium text-amber-800">(Mock OTP Code)</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
