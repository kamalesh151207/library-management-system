// client/src/pages/LandingPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, UserCheck, Feather, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('login');
  const [selectedRole, setSelectedRole] = useState('student');

  const roles = [
    { id: 'student', title: 'Student / Member', desc: 'Browse catalog, issue books & reserve titles online', icon: UserCheck, badge: 'Student Portal' },
    { id: 'author', title: 'Author / Publisher', desc: 'Publish titles, track readership & reviews', icon: Feather, badge: 'Author Portal' },
    { id: 'librarian', title: 'Librarian / Admin', desc: 'Manage inventory, issue returns & view bookings', icon: ShieldCheck, badge: 'Admin Access' },
  ];

  const handleAction = (e) => {
    e.preventDefault();
    if (selectedRole === 'librarian') navigate('/dashboard');
    else if (selectedRole === 'author') navigate('/author-dashboard');
    else navigate('/student-portal');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between font-sans">
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-xl shadow-md shadow-blue-600/20 text-white">
            <BookOpen className="w-6 h-6" />
          </div>
          <span className="font-bold text-xl text-slate-900 tracking-tight">LibAdmin Portal</span>
        </div>
        <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            onClick={() => setActiveTab('login')}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'login' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setActiveTab('register')}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'register' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Register
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12 flex-1 flex flex-col items-center justify-center space-y-10">
        <div className="text-center space-y-3 max-w-2xl">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 inline-block">
            {activeTab === 'login' ? 'Welcome Back' : 'Create an Account'}
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Select Your Role to {activeTab === 'login' ? 'Continue' : 'Get Started'}
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {roles.map((role) => {
            const Icon = role.icon;
            const isSelected = selectedRole === role.id;
            return (
              <div
                key={role.id}
                onClick={() => setSelectedRole(role.id)}
                className={`cursor-pointer rounded-2xl p-6 border transition-all duration-200 relative flex flex-col justify-between space-y-4 ${
                  isSelected
                    ? 'bg-white border-blue-600 ring-2 ring-blue-600/20 shadow-lg scale-[1.02]'
                    : 'bg-white border-slate-200/80 hover:border-slate-300 hover:shadow-md'
                }`}
              >
                {isSelected && <CheckCircle2 className="w-5 h-5 text-blue-600 absolute top-4 right-4" />}
                <div className="space-y-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    isSelected ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'bg-slate-100 text-slate-600'
                  }`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-2xs uppercase tracking-wider font-bold text-slate-400">{role.badge}</span>
                    <h3 className="text-lg font-bold text-slate-900">{role.title}</h3>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">{role.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <form onSubmit={handleAction} className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs w-full max-w-md space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Email or ID</label>
            <input
              type="text"
              required
              placeholder={selectedRole === 'student' ? 'STU-001' : 'user@domain.com'}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white transition-all"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Password</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white transition-all"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-3 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md shadow-blue-600/20 transition-all"
          >
            <span>Proceed as {roles.find(r => r.id === selectedRole)?.title}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        &copy; 2026 LibAdmin System. All rights reserved.
      </footer>
    </div>
  );
}