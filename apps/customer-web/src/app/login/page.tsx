'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/store/useAuthStore';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1';

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [step, setStep] = useState('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function sendOtp(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const ph = phone.startsWith('+') ? phone : '+880' + phone.replace(/\D/g, '').slice(-10);
      const res = await fetch(API + '/auth/send-otp', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone: ph }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed');
      setStep('otp');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error');
    } finally {
      setLoading(false);
    }
  }

  async function verifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const ph = phone.startsWith('+') ? phone : '+880' + phone.replace(/\D/g, '').slice(-10);
      const res = await fetch(API + '/auth/verify-otp', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone: ph, otp }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Invalid OTP');
      setAuth(data.user, data.accessToken);
      router.push('/');
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6">
        <Link href="/" className="text-green-600 font-bold text-lg block mb-6">DreamDay</Link>
        <h1 className="text-xl font-semibold mb-4">{step === 'phone' ? 'Enter phone' : 'Enter OTP'}</h1>
        {error && <p className="text-red-600 text-sm mb-4 bg-red-50 p-2 rounded">{error}</p>}
        {step === 'phone' ? (
          <form onSubmit={sendOtp}>
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01XXXXXXXXX" className="w-full border rounded-lg px-4 py-3 mb-4" required />
            <button type="submit" disabled={loading} className="w-full bg-green-500 text-white py-3 rounded-lg font-medium disabled:opacity-50">{loading ? 'Sending...' : 'Send OTP'}</button>
          </form>
        ) : (
          <form onSubmit={verifyOtp}>
            <input type="text" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="6-digit OTP" maxLength={6} className="w-full border rounded-lg px-4 py-3 mb-4 text-center text-lg" required />
            <button type="submit" disabled={loading} className="w-full bg-green-500 text-white py-3 rounded-lg font-medium disabled:opacity-50">{loading ? 'Verifying...' : 'Verify and Login'}</button>
            <button type="button" onClick={() => setStep('phone')} className="w-full mt-2 text-gray-500 text-sm">Change number</button>
          </form>
        )}
      </div>
    </div>
  );
}
