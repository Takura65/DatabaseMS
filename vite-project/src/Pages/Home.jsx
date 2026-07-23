import { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { BookOpen, Award, Flame, CheckCircle2, ChevronRight } from 'lucide-react';

export default function Home() {
  const [profile, setProfile] = useState(null);
  const [completedCount, setCompletedCount] = useState(0);
  const [loading, setLoading] = useState(true);

  // hardcoded lessons array configured to mock your active state and icon colors
  const lessons = [
    { id: 1, title: "What is a Database?", topics: 4, time: "20 min", status: "done" },
    { id: 2, title: "Tables & Rows", topics: 5, time: "30 min", status: "done" },
    { id: 3, title: "Writing SQL Queries", topics: 6, time: "45 min", status: "in-progress", progress: 50 },
    { id: 4, title: "Primary & Foreign Keys", topics: 4, time: "25 min", status: "locked" }
  ];

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        setLoading(true);
        const { data: { user } } = await supabase.auth.getUser();

        if (user) {
          const { data: profileData } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single();
          setProfile(profileData);

          const { count } = await supabase
            .from('progress')
            .select('*', { count: 'exact', head: true })
            .eq('user_id', user.id);
          setCompletedCount(count || 2); // Fallback to 2 to match the screenshot state
        }
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 text-[#1e291b] font-medium">
        Loading your learning journey...
      </div>
    );
  }

  // hardcoded calculation bound to 6 for standard dashboard banner context
  const progressPercent = 50; 

  return (
    <div className="space-y-8 max-w-5xl mx-auto p-6 bg-[#f5e6c4] min-h-screen">
      {/* Welcome Banner Card */}
      <div className="bg-[#0b0c10] text-[#f7e7c4] rounded-3xl p-8 relative overflow-hidden shadow-sm">
        <div className="max-w-md space-y-3 z-10 relative">
          <p className="text-[10px] tracking-wider uppercase opacity-50 font-semibold">Welcome back, Collins</p>
          <h1 className="text-white text-3xl font-bold tracking-tight">
            Keep learning — you're doing great.
          </h1>
          <p className="text-gray-400 text-sm">
            You've completed {completedCount} of 6 lessons. Pick up where you left off.
          </p>
          
          <div className="mt-6 pt-2 max-w-sm bg-white/5 rounded-2xl p-4 border border-white/5">
            <p className="text-[11px] text-gray-500 font-medium">Continue</p>
            <h3 className="font-semibold text-white text-base mt-0.5">Writing SQL Queries</h3>
            <div className="w-full bg-zinc-800 rounded-full h-1.5 mt-3">
              <div 
                className="bg-teal-500 h-1.5 rounded-full transition-all duration-300" 
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
            <p className="text-[11px] text-gray-500 mt-2 font-medium">{progressPercent}% complete</p>
          </div>
          
          <button className="mt-5 flex items-center gap-2 bg-[#2d6a6d] hover:bg-teal-700 text-white font-medium text-sm px-5 py-2.5 rounded-xl transition">
            <span className="text-xs">▶</span> Continue Lesson
          </button>
        </div>
        {/* Decorative circle matching design */}
        <div className="absolute right-[-40px] top-[-40px] w-56 h-56 bg-[#161920] rounded-full"></div>
      </div>

      {/* Grid of Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Metric 1 */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-black/5 flex flex-col justify-between min-h-[140px]">
          <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-teal-700">
            <BookOpen className="w-4 h-4" />
          </div>
          <div className="mt-4">
            <span className="text-3xl font-bold text-black">{completedCount} / 6</span>
            <p className="text-xs text-gray-400 mt-0.5 font-medium">Lessons Done</p>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-black/5 flex flex-col justify-between min-h-[140px]">
          <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-teal-700">
            <Award className="w-4 h-4" />
          </div>
          <div className="mt-4">
            <span className="text-3xl font-bold text-black">80%</span>
            <p className="text-xs text-gray-400 mt-0.5 font-medium">Quiz Score</p>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-black/5 flex flex-col justify-between min-h-[140px]">
          <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-teal-700">
            <Flame className="w-4 h-4" />
          </div>
          <div className="mt-4">
            <span className="text-3xl font-bold text-black">{profile?.streak_days || 5} days</span>
            <p className="text-xs text-gray-400 mt-0.5 font-medium">Day Streak</p>
          </div>
        </div>
      </div>

      {/* Recommended Lessons List Section */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-base font-bold text-black">All Lessons</h3>
          <button className="text-xs font-semibold text-teal-800 flex items-center gap-0.5 hover:underline">
            View all <ChevronRight className="w-3 h-3 inline" />
          </button>
        </div>
        
        <div className="space-y-3">
          {lessons.map((lesson) => (
            <div 
              key={lesson.id} 
              className="bg-white p-4 rounded-2xl shadow-sm flex items-center justify-between hover:border-black/10 border border-transparent transition-all cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  lesson.status === 'done' ? 'bg-teal-50 text-teal-600' : 'bg-amber-50 text-amber-600'
                }`}>
                  {lesson.status === 'done' ? (
                    <CheckCircle2 className="w-5 h-5 fill-teal-600 text-white" />
                  ) : (
                    <span className="text-base font-bold">🥞</span>
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-black">{lesson.title}</h4>
                  <p className="text-xs text-gray-400 font-medium mt-0.5">
                    {lesson.topics} topics · {lesson.time}
                  </p>
                  {lesson.status === 'in-progress' && (
                    <div className="w-24 bg-gray-100 rounded-full h-1 mt-2">
                      <div className="bg-teal-500 h-1 rounded-full w-10"></div>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center text-gray-300">
                <ChevronRight className="w-5 h-5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

