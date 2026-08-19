'use client';

import React, { useState, useEffect } from 'react';
import { useDocument } from '@/context/DocumentContext';
import { useToast } from '@/components/ui/Toast';
import { formatAadhaarInput, maskAadhaar } from '@/lib/utils';
import { 
  Fingerprint, Shield, Lock, CheckCircle2, 
  Loader2, KeyRound, Sparkles, X, RefreshCw 
} from 'lucide-react';

export function EsignOtpModal() {
  const { 
    signingParty, 
    setSigningParty, 
    document, 
    affixSign 
  } = useDocument();

  const { showToast, showSmsToast } = useToast();
  const [aadhaarInput, setAadhaarInput] = useState('');
  const [consentChecked, setConsentChecked] = useState(true);
  const [otpStage, setOtpStage] = useState<'INPUT_AADHAAR' | 'INPUT_OTP' | 'SUCCESS'>('INPUT_AADHAAR');
  const [otpValue, setOtpValue] = useState('');
  const [expectedOtp, setExpectedOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(60);

  useEffect(() => {
    if (signingParty) {
      setAadhaarInput(signingParty.aadhaar || '548912345678');
      setOtpStage('INPUT_AADHAAR');
      setOtpValue('');
      setExpectedOtp('');
      setConsentChecked(true);
    }
  }, [signingParty]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (otpStage === 'INPUT_OTP' && countdown > 0) {
      timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [otpStage, countdown]);

  if (!signingParty) return null;

  const handleRequestOtp = async () => {
    const cleanAadhaar = aadhaarInput.replace(/\D/g, '');
    if (cleanAadhaar.length !== 12) {
      showToast({
        title: 'Invalid Aadhaar',
        description: 'Please enter a valid 12-digit Indian Aadhaar number.',
        type: 'error',
      });
      return;
    }

    if (!consentChecked) {
      showToast({
        title: 'Consent Required',
        description: 'Please check the UIDAI authentication consent box.',
        type: 'error',
      });
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch('/api/esign/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          aadhaar: cleanAadhaar,
          partyName: signingParty.name,
          phone: signingParty.phone,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setExpectedOtp(data.mockOtp);
        setOtpStage('INPUT_OTP');
        setCountdown(60);
        showSmsToast(data.mockOtp, signingParty.phone);
      } else {
        showToast({
          title: 'OTP Request Error',
          description: data.error || 'UIDAI gateway service timeout.',
          type: 'error',
        });
      }
    } catch {
      showToast({
        title: 'Network Error',
        description: 'Could not connect to UIDAI ESP server.',
        type: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otpValue || otpValue.length !== 6) {
      showToast({
        title: 'Invalid OTP',
        description: 'Please enter the 6-digit OTP code.',
        type: 'error',
      });
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch('/api/esign/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          otp: otpValue,
          expectedOtp,
          aadhaar: aadhaarInput,
          partyName: signingParty.name,
          partyRole: signingParty.role,
          docId: document.id,
        }),
      });

      const data = await res.json();
      if (data.success && data.signDetails) {
        setOtpStage('SUCCESS');
        showToast({
          title: 'Aadhaar eSign Verified! ✍️',
          description: `Digital Certificate (X.509 SHA-256) attached for ${signingParty.name}.`,
          type: 'success',
        });

        setTimeout(() => {
          affixSign(signingParty.id, data.signDetails);
          setSigningParty(null);
        }, 900);
      } else {
        showToast({
          title: 'Verification Failed',
          description: data.error || 'Invalid OTP code.',
          type: 'error',
        });
      }
    } catch {
      showToast({
        title: 'Signing Error',
        description: 'Could not complete cryptographic signature.',
        type: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 text-slate-900 rounded-3xl max-w-lg w-full p-6 shadow-2xl relative font-sans">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-amber-100 to-red-100 text-amber-900 rounded-2xl border border-amber-300 shadow-xs">
              <Fingerprint className="w-6 h-6 text-amber-700" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base text-slate-900">UIDAI Aadhaar eSign Gateway</h3>
                <span className="text-[10px] bg-blue-100 text-blue-800 border border-blue-300 px-2 py-0.5 rounded-full font-mono font-semibold">
                  CCA Certified
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Signer: <strong className="text-slate-900">{signingParty.name}</strong> ({signingParty.label})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSigningParty(null)}
            className="p-1 rounded-xl text-slate-400 hover:text-slate-700 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* STAGE 1: Aadhaar Input & Consent */}
        {otpStage === 'INPUT_AADHAAR' && (
          <div className="space-y-4">
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-600 space-y-1">
              <div className="flex justify-between">
                <span>Signer Name:</span>
                <span className="text-slate-900 font-semibold">{signingParty.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Registered Mobile:</span>
                <span className="text-slate-900 font-semibold">{signingParty.phone}</span>
              </div>
              <div className="flex justify-between">
                <span>Doc Fingerprint:</span>
                <span className="text-emerald-700 font-mono font-bold">SHA-256 Anchored</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                12-Digit Aadhaar / Virtual ID (VID)
              </label>
              <div className="relative">
                <input
                  type="text"
                  maxLength={14}
                  value={formatAadhaarInput(aadhaarInput)}
                  onChange={(e) => setAadhaarInput(e.target.value.replace(/\D/g, ''))}
                  placeholder="5489 1234 5678"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-base font-mono tracking-widest text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                />
                <Shield className="absolute right-3.5 top-3.5 w-4 h-4 text-slate-400" />
              </div>
            </div>

            {/* Official Legal Consent */}
            <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <input
                id="uidai-consent-checkbox"
                type="checkbox"
                checked={consentChecked}
                onChange={(e) => setConsentChecked(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded text-emerald-700 accent-emerald-700 cursor-pointer"
              />
              <label htmlFor="uidai-consent-checkbox" className="text-[11px] text-slate-600 leading-relaxed cursor-pointer">
                I authorize UIDAI and C-DAC / NSDL e-Mudhra (ESP) to authenticate my identity data for generating an X.509 digital signature certificate under Section 3A of the Information Technology Act, 2000.
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSigningParty(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isLoading || aadhaarInput.replace(/\D/g, '').length !== 12 || !consentChecked}
                onClick={handleRequestOtp}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-800 to-teal-700 hover:from-emerald-700 hover:to-teal-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-xs shadow-xs transition-all cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Requesting OTP...
                  </>
                ) : (
                  <>
                    <KeyRound className="w-3.5 h-3.5" />
                    Get Aadhaar OTP
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* STAGE 2: OTP Verification */}
        {otpStage === 'INPUT_OTP' && (
          <div className="space-y-4">
            <div className="p-3.5 bg-amber-50 border border-amber-300 rounded-2xl text-xs text-amber-950 flex items-center justify-between shadow-xs">
              <div>
                <span className="font-bold block">OTP Sent to Mobile!</span>
                <span className="text-[11px] text-amber-800">Simulated SMS banner appeared at top right.</span>
              </div>
              {expectedOtp && (
                <button
                  type="button"
                  onClick={() => setOtpValue(expectedOtp)}
                  className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-xs transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Autofill {expectedOtp}
                </button>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Enter 6-Digit OTP
              </label>
              <input
                type="text"
                maxLength={6}
                value={otpValue}
                onChange={(e) => setOtpValue(e.target.value.replace(/\D/g, ''))}
                placeholder="481920"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-center text-2xl font-mono tracking-[0.5em] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Expires in {countdown}s</span>
              <button
                type="button"
                onClick={handleRequestOtp}
                disabled={countdown > 0}
                className="text-emerald-700 hover:text-emerald-800 font-semibold disabled:text-slate-400 flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" /> Resend OTP
              </button>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setOtpStage('INPUT_AADHAAR')}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
              >
                Back
              </button>
              <button
                type="button"
                disabled={isLoading || otpValue.length !== 6}
                onClick={handleVerifyOtp}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-800 to-teal-700 hover:from-emerald-700 hover:to-teal-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-xs shadow-xs transition-all cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Generating DSC Keypair...
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5" />
                    Verify & Affix eSign
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* STAGE 3: Success */}
        {otpStage === 'SUCCESS' && (
          <div className="py-6 text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-emerald-100 border-2 border-emerald-500 text-emerald-700 flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-base font-bold text-slate-900">Signature Affixed Successfully!</h4>
              <p className="text-xs text-slate-500 mt-0.5">
                X.509 Certificate issued by C-DAC Licensed Certifying Authority.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
