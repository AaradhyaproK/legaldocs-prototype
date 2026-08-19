'use client';

import React, { useState, useEffect } from 'react';
import { Party, SignDetails } from '@/types';
import { formatAadhaarInput, maskAadhaar } from '@/lib/utils';
import { Shield, Fingerprint, Lock, CheckCircle2, Loader2, KeyRound, Sparkles, RefreshCw } from 'lucide-react';
import { useToast } from '../ui/Toast';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  party: Party;
  docId: string;
  onSignSuccess: (partyRoleOrId: string, signDetails: SignDetails) => void;
}

export function AadhaarSignModal({ isOpen, onClose, party, docId, onSignSuccess }: Props) {
  const { showToast, showSmsToast } = useToast();
  const [aadhaarInput, setAadhaarInput] = useState('');
  const [consentChecked, setConsentChecked] = useState(true);
  const [otpStage, setOtpStage] = useState<'INPUT_AADHAAR' | 'INPUT_OTP' | 'SIGNING_SUCCESS'>('INPUT_AADHAAR');
  const [otpValue, setOtpValue] = useState('');
  const [expectedOtp, setExpectedOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(60);

  useEffect(() => {
    if (party.aadhaar) {
      setAadhaarInput(party.aadhaar);
    } else {
      setAadhaarInput('548912345678');
    }
    setOtpStage('INPUT_AADHAAR');
    setOtpValue('');
    setExpectedOtp('');
    setConsentChecked(true);
  }, [party, isOpen]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (otpStage === 'INPUT_OTP' && countdown > 0) {
      timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [otpStage, countdown]);

  if (!isOpen) return null;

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
        description: 'Please authorize UIDAI e-KYC consent before proceeding.',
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
          partyName: party.name,
          phone: party.phone,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setExpectedOtp(data.mockOtp);
        setOtpStage('INPUT_OTP');
        setCountdown(60);
        showSmsToast(data.mockOtp, party.phone);
      } else {
        showToast({
          title: 'OTP Request Failed',
          description: data.error || 'Failed to trigger OTP.',
          type: 'error',
        });
      }
    } catch {
      showToast({
        title: 'Network Error',
        description: 'Could not contact UIDAI ESP server.',
        type: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyAndSign = async () => {
    if (!otpValue || otpValue.length !== 6) {
      showToast({
        title: 'Invalid OTP',
        description: 'Please enter the 6-digit OTP received via SMS.',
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
          partyName: party.name,
          partyRole: party.role,
          docId,
        }),
      });

      const data = await res.json();
      if (data.success && data.signDetails) {
        setOtpStage('SIGNING_SUCCESS');
        showToast({
          title: 'Aadhaar eSign Verified! ✍️',
          description: `Digital Certificate (X.509 SHA-256) affixed for ${party.name}.`,
          type: 'success',
        });
        setTimeout(() => {
          onSignSuccess(party.role, data.signDetails);
          onClose();
        }, 1200);
      } else {
        showToast({
          title: 'eSign Verification Failed',
          description: data.error || 'Invalid OTP.',
          type: 'error',
        });
      }
    } catch {
      showToast({
        title: 'Network Error',
        description: 'Could not complete digital signing.',
        type: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const autofillOtp = () => {
    if (expectedOtp) {
      setOtpValue(expectedOtp);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 text-slate-100 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative overflow-hidden font-sans">
        {/* Glow styling */}
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* UIDAI / ESP Branding Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-amber-500/20 to-red-500/20 border border-amber-500/30 text-amber-400 rounded-xl">
              <Fingerprint className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base text-slate-100">UIDAI Aadhaar eSign Gateway</h3>
                <span className="text-[10px] bg-blue-950 text-blue-300 border border-blue-500/30 px-2 py-0.5 rounded-full font-mono">
                  CCA Certified
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Signing as: <strong className="text-slate-200">{party.name}</strong> ({party.label})
              </p>
            </div>
          </div>
        </div>

        {/* Stage 1: Enter Aadhaar & Consent */}
        {otpStage === 'INPUT_AADHAAR' && (
          <div className="space-y-4">
            <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-400 space-y-1">
              <div className="flex justify-between">
                <span>Signer Name:</span>
                <span className="font-semibold text-slate-200">{party.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Registered Mobile:</span>
                <span className="font-semibold text-slate-200">{party.phone}</span>
              </div>
              <div className="flex justify-between">
                <span>Auth Rail:</span>
                <span className="text-blue-400">UIDAI OTP Authentication v2.5</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                12-Digit Aadhaar / Virtual ID (VID)
              </label>
              <div className="relative">
                <input
                  type="text"
                  maxLength={14}
                  value={formatAadhaarInput(aadhaarInput)}
                  onChange={(e) => setAadhaarInput(e.target.value.replace(/\D/g, ''))}
                  placeholder="5489 1234 5678"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-base font-mono tracking-widest text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
                <Shield className="absolute right-3.5 top-3.5 w-5 h-5 text-slate-500" />
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Your Aadhaar is encrypted in transit and securely verified with UIDAI CIDR.
              </p>
            </div>

            {/* Consent Box */}
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/60 border border-slate-800">
              <input
                id="uidai-consent"
                type="checkbox"
                checked={consentChecked}
                onChange={(e) => setConsentChecked(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded text-blue-600 bg-slate-900 border-slate-700 focus:ring-0 cursor-pointer"
              />
              <label htmlFor="uidai-consent" className="text-[11px] text-slate-400 leading-relaxed cursor-pointer">
                I hereby state that I have no objection to authenticating myself with Aadhaar OTP based system and give my consent for providing my Identity Data to UIDAI for generating digital signature certificate (DSC) under IT Act, 2000.
              </label>
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-slate-400 hover:text-slate-200 text-sm transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isLoading || aadhaarInput.replace(/\D/g, '').length !== 12 || !consentChecked}
                onClick={handleRequestOtp}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm shadow-lg shadow-blue-900/40 transition-all cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Requesting OTP...
                  </>
                ) : (
                  <>
                    <KeyRound className="w-4 h-4" />
                    Get Aadhaar OTP
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Stage 2: Enter OTP */}
        {otpStage === 'INPUT_OTP' && (
          <div className="space-y-4">
            <div className="p-3 bg-amber-950/40 border border-amber-500/30 rounded-xl text-xs text-amber-200 flex items-center justify-between">
              <div>
                <span className="font-semibold block">OTP Sent to Registered Mobile!</span>
                <span className="text-[11px] text-amber-300/80">
                  Simulated SMS banner appeared at top right corner.
                </span>
              </div>
              {expectedOtp && (
                <button
                  type="button"
                  onClick={autofillOtp}
                  className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-xs transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Autofill {expectedOtp}
                </button>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Enter 6-Digit OTP
              </label>
              <input
                type="text"
                maxLength={6}
                value={otpValue}
                onChange={(e) => setOtpValue(e.target.value.replace(/\D/g, ''))}
                placeholder="481920"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-center text-2xl font-mono tracking-[0.5em] text-amber-300 placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              />
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Expires in {countdown}s</span>
              <button
                type="button"
                onClick={handleRequestOtp}
                disabled={countdown > 0}
                className="text-blue-400 hover:text-blue-300 disabled:text-slate-600 flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" /> Resend OTP
              </button>
            </div>

            {/* Cryptographic Preview */}
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[11px] font-mono text-slate-400 space-y-1">
              <div className="flex justify-between">
                <span>Doc Fingerprint:</span>
                <span className="text-slate-300">SHA-256 Verified</span>
              </div>
              <div className="flex justify-between">
                <span>Signer:</span>
                <span className="text-slate-300">{maskAadhaar(aadhaarInput)}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setOtpStage('INPUT_AADHAAR')}
                className="px-4 py-2.5 rounded-xl text-slate-400 hover:text-slate-200 text-sm transition-colors"
              >
                Back
              </button>
              <button
                type="button"
                disabled={isLoading || otpValue.length !== 6}
                onClick={handleVerifyAndSign}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm shadow-lg shadow-emerald-900/40 transition-all cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Generating DSC Keypair...
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    Verify & Affix eSign
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Stage 3: Success */}
        {otpStage === 'SIGNING_SUCCESS' && (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-slate-100">Signature Affixed Successfully!</h4>
              <p className="text-xs text-slate-400 mt-1">
                X.509 Digital Certificate issued by C-DAC Licensed Certifying Authority.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
