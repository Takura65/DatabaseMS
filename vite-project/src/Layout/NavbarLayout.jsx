import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { Database, User, LogOut } from 'lucide-react';

export default function NavbarLayout() {
  const navigate = useNavigate();

  // Link layout style logic matching the screenshot's plain-text navigation links
  const navLinkStyle = ({ isActive }) =>
    `text-sm transition-colors duration-200 ${
      isActive 
        ? 'text-gray-950 font-medium' 
        : 'text-gray-400 hover:text-gray-600 font-medium'
    }`;

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#f5e6c4] text-gray-900 flex flex-col font-sans">
      {/* Top Navigation Bar Container */}
      <header className="w-full bg-white px-10 py-3.5 flex justify-between items-center shadow-xs border-b border-gray-100">
        
        {/* Brand/Logo Element */}
        <div className="flex items-center gap-2.5 font-bold text-sm tracking-tight text-gray-950">
          <div className="w-7 h-7 bg-black rounded-lg flex items-center justify-center">
            <Database className="w-4 h-4 text-[#f5e6c4]" />
          </div>
          DBMS Learn
        </div>
        
        {/* Core Nav Links Block */}
        <nav className="flex items-center gap-8 pl-12">
          <NavLink to="/home" className={navLinkStyle}>Home</NavLink>
          <NavLink to="/lessons" className={navLinkStyle}>Lessons</NavLink>
          <NavLink to="/quiz" className={navLinkStyle}>Quiz</NavLink>
          <NavLink to="/progress" className={navLinkStyle}>Progress</NavLink>
        </nav>

        {/* Right-Aligned Control Actions Group */}
        <div className="flex items-center gap-5">
          {/* Accent Profile Route Pill Button */}
          <NavLink 
            to="/profile" 
            className="flex items-center gap-1.5 px-4 py-1.5 bg-[#2d6a6d] hover:bg-teal-700 text-white text-xs font-semibold rounded-full transition-colors"
          >
            <User className="w-3.5 h-3.5" />
            Profile
          </NavLink>

          {/* Logout Context Anchor */}
          <button 
            onClick={handleLogout}
            className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600 font-medium transition-colors cursor-pointer"
          >
            <LogOut className="w-3 h-3 text-gray-400" />
            Logout
          </button>
        </div>
      </header>

      {/* Main Container Workspace */}
      <main className="flex-1 w-full">
        <Outlet />
      </main>
    </div>
  );
}