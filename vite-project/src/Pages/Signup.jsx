import { useState } from 'react';
import { supabase } from '../supabaseClient';
import { Link, useNavigate } from 'react-router-dom';
import { Database, User, Mail, Lock, Eye, EyeOff } from 'lucide-react';

export default function Signup() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (!agreeTerms) {
      setError('You must agree to the Terms of Service and Privacy Policy');
      return;
    }

    setLoading(true);
    setError(null);

    const fullNameTrimmed = fullName.trim();
    const emailTrimmed = email.trim();

    const { data, error: signUpError } = await supabase.auth.signUp({
      email: emailTrimmed,
      password,
      options: {
        data: {
          full_name: fullNameTrimmed,
        },
      },
    });

    if (signUpError) {
      setError(signUpError.message);
      setLoading(false);
      return;
    }

    if (data?.user) {
      const profilePayload = { id: data.user.id, full_name: fullNameTrimmed, streak_days: 0 };
      const { error: profileError } = await supabase
        .from('profiles')
        .upsert(profilePayload, { onConflict: 'id' });

      if (profileError) {
        console.warn('Profile sync failed:', profileError.message);
      }
    }

    setLoading(false);

    if (data?.session) {
      navigate('/home');
      return;
    }

    alert('Registration successful! Please check your email for verification before logging in.');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#f5e6c4] flex flex-col justify-center items-center px-4 font-sans">
      
      {/* Brand Header Header Block */}
      <div className="text-center mb-5 space-y-1">
        <div className="w-10 h-10 bg-black rounded-xl mx-auto mb-2.5 flex items-center justify-center">
          <Database className="w-5 h-5 text-[#f5e6c4]" />
        </div>
        <h2 className="text-base font-bold text-gray-950 tracking-tight">Create an account</h2>
        <p className="text-[11px] text-gray-400 font-medium">Start learning databases for free</p>
      </div>

      {/* Main Registration Box */}
      <div className="w-full max-w-sm bg-white p-7 rounded-2xl shadow-sm border border-black/5 overflow-hidden border-t-4 border-t-[#2d6a6d]">

        {error && (
          <div className="mb-4 text-[11px] text-red-600 bg-red-50 p-2.5 rounded-xl border border-red-100 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-3.5 text-left">
          
          {/* Full Name Input Column */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-gray-400">Full Name</label>
            <div className="relative flex items-center">
              <User className="w-3.5 h-3.5 text-gray-300 absolute left-3" />
              <input
                type="text"
                placeholder="Amara Okonkwo"
                required
                className="w-full pl-9 pr-4 py-2 bg-[#fdfaf2] text-xs border border-gray-100 rounded-xl focus:outline-none text-gray-800 placeholder-gray-300 font-medium"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
          </div>

          {/* Email Address Input Column */}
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

          {/* New Password Input Column */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-gray-400">Password</label>
            <div className="relative flex items-center">
              <Lock className="w-3.5 h-3.5 text-gray-300 absolute left-3" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="At least 6 characters"
                required
                className="w-full pl-9 pr-9 py-2 bg-[#fdfaf2] text-xs border border-gray-100 rounded-xl focus:outline-none text-gray-800 placeholder-gray-300 font-medium"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 text-gray-300 hover:text-gray-400 focus:outline-none cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Verification Confirm Input Column */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-gray-400">Confirm Password</label>
            <div className="relative flex items-center">
              <Lock className="w-3.5 h-3.5 text-gray-300 absolute left-3" />
              <input
                type="password"
                placeholder="••••••••"
                required
                className="w-full pl-9 pr-4 py-2 bg-[#fdfaf2] text-xs border border-gray-100 rounded-xl focus:outline-none text-gray-800 placeholder-gray-300 font-medium"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>

          {/* Legal Accept Checkbox Group Row */}
          <div className="pt-0.5">
            <label className="flex items-start gap-2 text-[11px] font-medium text-gray-400 leading-normal cursor-pointer select-none">
              <input
                type="checkbox"
                required
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="w-3.5 h-3.5 rounded border-gray-200 accent-[#2d6a6d] mt-0.5"
              />
              <span>
                I agree to the{' '}
                <Link to="/terms" className="text-teal-600 font-bold hover:underline">Terms of Service</Link>
                {' '}and{' '}
                <Link to="/privacy" className="text-teal-600 font-bold hover:underline">Privacy Policy</Link>
              </span>
            </label>
          </div>

          {/* Submit Trigger Action */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-2 bg-[#2d6a6d] text-white font-medium text-xs rounded-xl hover:bg-teal-700 transition-colors disabled:opacity-50 tracking-wide cursor-pointer shadow-xs"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        {/* Existing Route Alternative Context Link */}
        <p className="text-center text-[11px] text-gray-400 font-medium mt-5">
          Already have an account?{' '}
          <Link to="/login" className="text-teal-600 font-bold hover:underline ml-0.5">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}