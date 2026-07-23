import { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [fullName, setFullName] = useState('Amara Okonkwo');
  const [email, setEmail] = useState('amara@university.edu');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchProfile() {
      try {
        setLoading(true);
        const { data: { user } } = await supabase.auth.getUser();

        if (user) {
          setEmail(user.email || 'amara@university.edu');
          const { data: profileData } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single();

          if (profileData) {
            setProfile(profileData);
            if (profileData.full_name) setFullName(profileData.full_name);
          }
        }
      } catch (err) {
        console.error('Error fetching profile detail:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, []);

  const handleUpdateDetails = async (e) => {
    e.preventDefault();
    alert('Details updating feature...');
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    alert('Password updating feature...');
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 text-[#1e291b] font-medium">
        Loading personal settings...
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-xl mx-auto p-6 bg-[#f5e6c4] min-h-screen font-sans text-left">
      {/* View Title */}
      <div>
        <h1 className="text-xl font-bold text-gray-900">Profile</h1>
        <p className="text-xs text-gray-400 font-medium mt-0.5">Your account details</p>
      </div>

      {/* Main Avatar Card Section */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-black/5 flex items-center gap-4">
        <div className="w-14 h-14 bg-[#2d6a6d] text-white rounded-xl flex items-center justify-center font-bold text-lg uppercase flex-shrink-0">
          CS
        </div>
        <div className="space-y-0.5">
          <h2 className="text-sm font-bold text-gray-950">Collins Sixpence</h2>
          <p className="text-[11px] text-gray-400 font-medium">
            Student · joined Sep 2026
          </p>
          <button className="text-[11px] text-teal-600 font-semibold hover:underline block pt-0.5">
            Change photo
          </button>
        </div>
      </div>

      {/* Edit Details Input Card */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-black/5 space-y-4">
        <h3 className="text-xs font-bold text-gray-900">Edit Details</h3>
        <form onSubmit={handleUpdateDetails} className="space-y-3.5">
          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 font-bold block">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3 py-2 bg-[#fdfaf2] text-xs border border-gray-100 rounded-xl focus:outline-none focus:border-gray-200 font-medium text-gray-800"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 font-bold block">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 bg-[#fdfaf2] text-xs border border-gray-100 rounded-xl focus:outline-none focus:border-gray-200 font-medium text-gray-800"
            />
          </div>

          <button
            type="submit"
            className="px-4 py-2 bg-[#2d6a6d] hover:bg-teal-700 text-white font-medium text-xs rounded-xl transition-colors"
          >
            Save Changes
          </button>
        </form>
      </div>

      {/* Change Password Card Block */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-black/5 space-y-4">
        <h3 className="text-xs font-bold text-gray-900">Change Password</h3>
        <form onSubmit={handleUpdatePassword} className="space-y-3.5">
          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 font-bold block">Current Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-3 py-2 bg-[#fdfaf2] text-xs border border-gray-100 rounded-xl focus:outline-none focus:border-gray-200 font-medium text-gray-800 placeholder-gray-300"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 font-bold block">New Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-3 py-2 bg-[#fdfaf2] text-xs border border-gray-100 rounded-xl focus:outline-none focus:border-gray-200 font-medium text-gray-800 placeholder-gray-300"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 font-bold block">Confirm New Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-3 py-2 bg-[#fdfaf2] text-xs border border-gray-100 rounded-xl focus:outline-none focus:border-gray-200 font-medium text-gray-800 placeholder-gray-300"
            />
          </div>

          <button
            type="submit"
            className="px-4 py-2 bg-black hover:bg-zinc-900 text-white font-medium text-xs rounded-xl transition-colors"
          >
            Update Password
          </button>
        </form>
      </div>

      {/* Sign Out Layout Footer Action */}
      <div className="pt-2">
        <button
          onClick={handleLogout}
          className="w-full py-2.5 bg-[#ebdcb9] hover:bg-[#e4d3ac] text-gray-700 font-medium text-xs rounded-xl transition-colors flex items-center justify-center gap-2 border border-black/5"
        >
          <LogOut className="w-3.5 h-3.5 text-gray-500" /> Sign out
        </button>
      </div>
    </div>
  );
}