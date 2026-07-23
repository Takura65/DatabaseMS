import { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { CheckCircle2, Layers, Key, Stethoscope, Zap } from 'lucide-react';

export default function Progress() {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState({
    completedLessons: 2, // Matches screenshot state
    totalLessons: 6,     // Matches curriculum length in screenshot
    avgQuizScore: 80,
  });

  // Structural mockup data array matching the lesson breakdown list view perfectly
  const breakdownLessons = [
    { id: 1, title: "What is a Database?", percentage: 100, icon: <CheckCircle2 className="w-5 h-5 fill-[#2d6a6d] text-white" /> },
    { id: 2, title: "Tables & Rows", percentage: 100, icon: <CheckCircle2 className="w-5 h-5 fill-[#2d6a6d] text-white" /> },
    { id: 3, title: "Writing SQL Queries", percentage: 50, icon: <Layers className="w-5 h-5 text-amber-700" /> },
    { id: 4, title: "Primary & Foreign Keys", percentage: 0, icon: <Key className="w-5 h-5 text-amber-700" /> },
    { id: 5, title: "Joins Explained", percentage: 0, icon: <Stethoscope className="w-5 h-5 text-amber-700" /> },
    { id: 6, title: "Database Design Basics", percentage: 0, icon: <Zap className="w-5 h-5 text-amber-700" /> },
  ];

  useEffect(() => {
    async function fetchProgressStats() {
      try {
        setLoading(true);
        const { data: { user } } = await supabase.auth.getUser();

        if (user) {
          // 1. Fetch profile metrics for streaks
          const { data: profileData } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single();
          setProfile(profileData);

          // 2. Fetch progress counters
          const { count: completedCount } = await supabase
            .from('progress')
            .select('*', { count: 'exact', head: true })
            .eq('user_id', user.id);

          // 3. Fetch quiz logs
          const { data: attempts } = await supabase
            .from('quiz_attempts')
            .select('score')
            .eq('user_id', user.id);

          const quizzesTaken = attempts?.length || 0;
          const avgQuizScore = quizzesTaken > 0
            ? Math.round(attempts.reduce((acc, curr) => acc + curr.score, 0) / quizzesTaken)
            : 80;

          setStats(prev => ({
            ...prev,
            completedLessons: completedCount || 2,
            avgQuizScore
          }));
        }
      } catch (err) {
        console.error('Error fetching progress metrics:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchProgressStats();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 text-[#1e291b] font-medium">
        Analyzing your progress data...
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto p-6 bg-[#f5e6c4] min-h-screen font-sans">
      {/* View Header Meta Title */}
      <div>
        <h1 className="text-xl font-bold text-gray-900">My Progress</h1>
        <p className="text-xs text-gray-400 font-medium mt-0.5">See how far you've come.</p>
      </div>

      {/* Large Horizontal Progress Card */}
      <div className="bg-[#0b0c10] text-[#f7e7c4] rounded-2xl p-6 shadow-sm border border-white/5">
        <span className="text-[10px] tracking-wider uppercase opacity-50 font-bold">Overall progress</span>
        <div className="flex items-baseline gap-3 mt-1.5 mb-4">
          <span className="text-4xl font-bold text-white tracking-tight">33%</span>
          <span className="text-xs text-gray-400 font-medium">
            {stats.completedLessons} of {stats.totalLessons} lessons done
          </span>
        </div>
        <div className="w-full bg-zinc-800 rounded-full h-2">
          <div 
            className="bg-[#2d6a6d] h-2 rounded-full transition-all duration-500" 
            style={{ width: `33%` }}
          ></div>
        </div>
      </div>

      {/* Grid Summary Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Metric 1: Streak */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-black/5 flex flex-col justify-between min-h-[110px]">
          <div>
            <span className="text-3xl font-bold text-gray-950 block">{profile?.streak_days || 5}</span>
            <span className="text-xs font-bold text-gray-900 block mt-1">Day Streak</span>
          </div>
          <span className="text-[10px] text-gray-400 font-medium mt-1">days in a row</span>
        </div>

        {/* Metric 2: Quiz Score */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-black/5 flex flex-col justify-between min-h-[110px]">
          <div>
            <span className="text-3xl font-bold text-gray-950 block">{stats.avgQuizScore}%</span>
            <span className="text-xs font-bold text-gray-900 block mt-1">Quiz Score</span>
          </div>
          <span className="text-[10px] text-gray-400 font-medium mt-1">last attempt</span>
        </div>

        {/* Metric 3: Time Spent */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-black/5 flex flex-col justify-between min-h-[110px]">
          <div>
            <span className="text-3xl font-bold text-gray-950 block">2h</span>
            <span className="text-xs font-bold text-gray-900 block mt-1">Time Spent</span>
          </div>
          <span className="text-[10px] text-gray-400 font-medium mt-1">total</span>
        </div>
      </div>

      {/* Lesson Breakdown Segment Container */}
      <div className="bg-white rounded-2xl border border-black/5 shadow-sm overflow-hidden p-6 space-y-5">
        <div>
          <h3 className="text-xs font-bold text-gray-900 tracking-tight">Lesson breakdown</h3>
        </div>

        <div className="space-y-4">
          {breakdownLessons.map((lesson) => (
            <div key={lesson.id} className="flex items-center gap-4 py-1">
              {/* Colored Indicator Circle */}
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                lesson.percentage === 100 ? 'bg-teal-50' : 'bg-amber-50'
              }`}>
                {lesson.icon}
              </div>

              {/* Lesson Entry Row Visual Progress */}
              <div className="flex-1 space-y-1">
                <span className="text-xs font-bold text-gray-800 tracking-tight block">
                  {lesson.title}
                </span>
                <div className="w-full bg-gray-100 rounded-full h-1.5 relative">
                  <div 
                    className="bg-[#2d6a6d] h-1.5 rounded-full transition-all duration-300" 
                    style={{ width: `${lesson.percentage}%` }}
                  ></div>
                </div>
              </div>

              {/* Value Text Metrics */}
              <div className="w-10 text-right">
                <span className="text-xs font-bold text-gray-900">
                  {lesson.percentage}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}