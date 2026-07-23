import { useState } from 'react';
import { supabase } from '../supabaseClient';
import { Link, useNavigate } from 'react-router-dom';
import { Database, Mail } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      const { data, error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/login`,
      });

      if (resetError) {
        setError(resetError.message || 'Unable to send reset email.');
      } else {
        setMessage('If this email exists, a password reset link has been sent.');
      }
    } catch (err) {
      setError(err?.message || 'Unable to send reset email. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5e6c4] flex flex-col justify-center items-center px-4 font-sans">
      <div className="text-center mb-5 space-y-1">
        <div className="w-10 h-10 bg-black rounded-xl mx-auto mb-2.5 flex items-center justify-center">
          <Database className="w-5 h-5 text-[#f5e6c4]" />
        </div>
        <h2 className="text-base font-bold text-gray-950 tracking-tight">Reset your password</h2>
        <p className="text-[11px] text-gray-400 font-medium">Enter your email and we’ll send a reset link.</p>
      </div>

      <div className="w-full max-w-sm bg-white p-7 rounded-2xl shadow-sm border border-black/5 overflow-hidden border-t-4 border-t-[#2d6a6d]">
        {message && (
          <div className="mb-4 text-[11px] text-teal-700 bg-teal-50 p-2.5 rounded-xl border border-teal-100 font-medium">
            {message}
          </div>
        )}

        {error && (
          <div className="mb-4 text-[11px] text-red-600 bg-red-50 p-2.5 rounded-xl border border-red-100 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleReset} className="space-y-4 text-left">
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-gray-400">Email</label>
            <div className="relative flex items-center">
              <Mail className="w-3.5 h-3.5 text-gray-300 absolute left-3" />
              <input
                type="email"
                placeholder="you@university.edu"
                required
                className="w-full pl-9 pr-4 py-2 bg-[#fdfaf2] text-xs border border-gray-100 rounded-xl focus:outline-none text-gray-800 placeholder-gray-300 font-medium"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-2 bg-[#2d6a6d] text-white font-medium text-xs rounded-xl hover:bg-teal-700 transition-colors disabled:opacity-50 tracking-wide cursor-pointer shadow-xs"
          >
            {loading ? 'Sending reset link...' : 'Send reset link'}
          </button>
        </form>

        <p className="text-center text-[11px] text-gray-400 font-medium mt-5">
          Remembered your password?{' '}
          <button type="button" onClick={() => navigate('/login')} className="text-teal-600 font-bold hover:underline ml-0.5">
            Log in
          </button>
        </p>
      </div>
    </div>
  );
}
