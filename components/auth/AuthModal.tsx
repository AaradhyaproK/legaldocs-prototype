'use client';

import React, { useState } from 'react';
import { useDocument } from '@/context/DocumentContext';
import { 
  X, Phone, ShieldCheck, Lock, ArrowRight, 
  Sparkles, CheckCircle2, RefreshCw, KeyRound, User, Mail
} from 'lucide-react';

export function AuthModal() {
  const { isAuthModalOpen, setIsAuthModalOpen, loginSimulated } = useDocument();

  const [authStep, setAuthStep] = useState<'PHONE_INPUT' | 'OTP_VERIFY'>('PHONE_INPUT');
  const [fullName, setFullName] = useState('Aaradhya Pathak');
  const [phoneNumber, setPhoneNumber] = useState('+91 98450 12345');
  const [otpCode, setOtpCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setAuthStep('OTP_VERIFY');
      setOtpCode('4892'); // Pre-fill simulation OTP
    }, 450);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      loginSimulated(fullName, phoneNumber);
      setAuthStep('PHONE_INPUT');
    }, 400);
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      loginSimulated('Aaradhya Pathak (Google)', '+91 98450 12345');
    }, 400);
  };

  const handleGuestAccess = () => {
    loginSimulated('Guest Legal Counsel', '+91 98000 00000');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4 font-sans text-slate-900 animate-in fade-in duration-200">
      <div className="bg-white border border-slate-200/90 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative">
        {/* Header Ribbon */}
        <div className="bg-gradient-to-r from-emerald-900 to-teal-900 text-white p-6 relative">
          <button
            type="button"
            onClick={() => setIsAuthModalOpen(false)}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-3 mb-2">
            <img 
              src="/logo-mudranka.svg" 
              alt="mudrank.in Logo" 
              className="h-8 w-auto object-contain bg-white/90 p-1 rounded-lg"
            />
            <div>
              <h2 className="font-extrabold text-base tracking-tight text-white flex items-center gap-1.5">
                mudrank<span className="text-emerald-300 font-serif italic">.in</span>
                <span className="text-[10px] bg-emerald-700/80 border border-emerald-500/50 px-2 py-0.2 rounded-full font-mono">
                  Secure SSO
                </span>
              </h2>
            </div>
          </div>
          <p className="text-xs text-emerald-100/90 leading-relaxed">
            Sign in to auto-fill verified KYC, procure legal e-stamps, and execute UIDAI Aadhaar eSigns.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4">
          {authStep === 'PHONE_INPUT' ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-emerald-800" /> Full Legal Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Aaradhya Pathak"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600/40"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-emerald-800" /> Mobile Number (For Aadhaar OTP)
                </label>
                <input
                  type="tel"
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+91 98450 12345"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs font-semibold font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600/40"
                />
                <span className="text-[10px] text-slate-500 mt-1 block">
                  A 4-digit verification code will be sent to this number.
                </span>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md shadow-emerald-900/10 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    Sending OTP...
                  </>
                ) : (
                  <>
                    Continue with Mobile OTP <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>

              <div className="relative flex items-center justify-center my-3">
                <div className="border-t border-slate-200 w-full" />
                <span className="bg-white px-2 text-[10px] uppercase tracking-wider text-slate-400 font-semibold absolute">
                  or
                </span>
              </div>

              {/* Google 1-Tap Simulation */}
              <button
                type="button"
                onClick={handleGoogleLogin}
                className="w-full py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.34 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.34 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                  />
                </svg>
                Continue with Google
              </button>

              <button
                type="button"
                onClick={handleGuestAccess}
                className="w-full text-center text-xs text-slate-500 hover:text-emerald-800 font-semibold transition-colors py-1 cursor-pointer"
              >
                Skip & Explore Studio as Guest →
              </button>
            </form>
          ) : (
            /* OTP Verification Screen */
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="p-3 bg-emerald-50/70 rounded-xl border border-emerald-200 text-xs text-emerald-950 space-y-1">
                <div className="font-bold flex items-center gap-1 text-emerald-900">
                  <KeyRound className="w-3.5 h-3.5 text-emerald-700" /> Enter 4-Digit Mobile OTP
                </div>
                <p className="text-[11px] text-emerald-800">
                  Simulated OTP <span className="font-mono font-bold bg-white px-1.5 py-0.5 rounded border border-emerald-300">4892</span> sent to {phoneNumber}.
                </p>
              </div>

              <div>
                <input
                  type="text"
                  maxLength={4}
                  required
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="4892"
                  className="w-full bg-slate-50 border-2 border-emerald-600 rounded-xl px-4 py-2.5 text-center text-lg font-mono font-bold tracking-widest text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setAuthStep('PHONE_INPUT')}
                  className="px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 py-2.5 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md shadow-emerald-900/10 flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      Verify & Open Studio <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Security Trust Footer */}
        <div className="bg-slate-50 p-3 border-t border-slate-200 text-center font-mono text-[10px] text-slate-500 flex items-center justify-center gap-1.5">
          <Lock className="w-3 h-3 text-emerald-700" />
          <span>256-Bit Encrypted Auth • DPDP Act 2023 Compliant</span>
        </div>
      </div>
    </div>
  );
}
