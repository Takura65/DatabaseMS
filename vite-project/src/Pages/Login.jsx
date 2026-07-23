import { useState } from 'react';
import { supabase } from '../supabaseClient';
import { Link, useNavigate } from 'react-router-dom';
import { Database, Mail, Lock, Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { data, error: loginError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (loginError) {
      const message = loginError.message || 'Unable to sign in. Please try again.';
      setError(message);
      setLoading(false);
      return;
    }

    if (data?.session) {
      setLoading(false);
      navigate('/home');
      return;
    }

    setError('Your account is ready, but sign-in did not return a session. Please try again.');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#f5e6c4] flex flex-col justify-center items-center px-4 font-sans">
      
      {/* Brand Header Group */}
      <div className="text-center mb-5 space-y-1">
        <div className="w-10 h-10 bg-black rounded-xl mx-auto mb-2.5 flex items-center justify-center">
          <Database className="w-5 h-5 text-[#f5e6c4]" />
        </div>
        <h2 className="text-base font-bold text-gray-950 tracking-tight">DBMS Learn</h2>
        <p className="text-[11px] text-gray-400 font-medium">
          Your beginner-friendly database learning site
        </p>
      </div>

      {/* Main Authentication Card Form */}
      <div className="w-full max-w-sm bg-white p-7 rounded-2xl shadow-sm border border-black/5 overflow-hidden border-t-4 border-t-[#2d6a6d]">

        {error && (
          <div className="mb-4 text-[11px] text-red-600 bg-red-50 p-2.5 rounded-xl border border-red-100 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4 text-left">
          
          {/* Email Address Row */}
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

          {/* User Secure Password Row */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-gray-400">Password</label>
            <div className="relative flex items-center">
              <Lock className="w-3.5 h-3.5 text-gray-300 absolute left-3" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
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

          {/* Interactive Remember Me & Forgot Credentials Utility Link Row */}
          <div className="flex justify-between items-center pt-0.5 text-[11px] font-medium">
            <label className="flex items-center gap-1.5 text-gray-400 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-3.5 h-3.5 rounded border-gray-200 accent-[#2d6a6d]"
              />
              Remember me
            </label>
            <Link to="/forgot-password" className="text-teal-600 hover:underline">
              Forgot password?
            </Link>
          </div>

          {/* Action Call Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-2 bg-[#2d6a6d] text-white font-medium text-xs rounded-xl hover:bg-teal-700 transition-colors disabled:opacity-50 tracking-wide cursor-pointer shadow-xs"
          >
            {loading ? 'Logging in...' : 'Log in'}
          </button>
        </form>

        {/* Alternate Sign Up Link */}
        <p className="text-center text-[11px] text-gray-400 font-medium mt-5">
          Don't have an account?{' '}
          <Link to="/signup" className="text-teal-600 font-bold hover:underline ml-0.5">
            Sign up free
          </Link>
        </p>
      </div>
    </div>
  );
}