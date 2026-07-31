// client/src/pages/Dashboard.jsx
import React, { useState } from 'react';
import { 
  BookOpen, Users, Clock, AlertTriangle, ArrowUpRight, 
  TrendingUp, BookmarkPlus, Check, X, Search, Filter, ShieldCheck 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from 'recharts';
import { useLibrary } from '../context/LibraryContext';

export default function Dashboard() {
  const navigate = useNavigate();
  const { books, students, issues, reservations, issueBook, cancelReservation } = useLibrary();
  const [searchTerm, setSearchTerm] = useState('');

  const activeIssues = issues.filter((i) => i.status === 'Issued');
  const overdueIssues = issues.filter((i) => i.status === 'Issued' && new Date(i.dueDate) < new Date());

  // Fulfill student online booking directly from dashboard
  const handleFulfillReservation = (res) => {
    // Default 14-day return period
    const defaultDueDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const result = issueBook({
      studentId: res.studentId,
      isbn: res.isbn,
      dueDate: defaultDueDate,
    });

    if (!result.success) {
      alert(result.message);
    }
  };

  // Chart Data
  const chartData = [
    { month: 'Jan', issues: 45, returns: 38 },
    { month: 'Feb', issues: 52, returns: 48 },
    { month: 'Mar', issues: 78, returns: 65 },
    { month: 'Apr', issues: 64, returns: 60 },
    { month: 'May', issues: 90, returns: 82 },
    { month: 'Jun', issues: 85, returns: 79 },
    { month: 'Jul', issues: activeIssues.length + 12, returns: activeIssues.length },
  ];

  // Category Breakdown Data
  const categoryData = [
    { name: 'Software', value: books.filter((b) => b.category === 'Software Engineering').length || 4 },
    { name: 'AI & Data', value: books.filter((b) => b.category === 'AI & Data Science').length || 3 },
    { name: 'EEE & Elec', value: books.filter((b) => b.category === 'EEE & Electronics').length || 2 },
    { name: 'General', value: books.filter((b) => b.category === 'General Science').length || 1 },
  ];

  const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#6366f1'];

  const filteredReservations = reservations.filter(
    (r) =>
      r.bookTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.isbn.includes(searchTerm)
  );

  const stats = [
    { label: 'Total Inventory', value: books.length, icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-200' },
    { label: 'Registered Members', value: students.length, icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200' },
    { label: 'Books Currently Issued', value: activeIssues.length, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200' },
    { label: 'Overdue Returns', value: overdueIssues.length, icon: AlertTriangle, color: 'text-rose-600', bg: 'bg-rose-50 border-rose-200' },
    { label: 'Pending Bookings', value: reservations.length, icon: BookmarkPlus, color: 'text-indigo-600', bg: 'bg-indigo-50 border-indigo-200' },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Librarian Operations Console</h1>
          </div>
          <p className="text-slate-500 text-sm mt-1">Live overview of online student reservations, catalog inventory, and issue activity</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/add-book')}
            className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-4 py-2.5 rounded-xl text-sm flex items-center gap-2 shadow-md shadow-blue-600/20 transition-all"
          >
            <span>+ Add New Title</span>
          </button>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div 
              key={stat.label} 
              className="bg-white border border-slate-200/80 rounded-2xl p-4 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xs font-bold text-slate-400 uppercase tracking-wider">{stat.label}</span>
                <div className={`p-2 rounded-xl border ${stat.bg}`}>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
              </div>
              <p className="text-2xl font-extrabold text-slate-900 mt-3">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Online Student Reservations Panel */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl border border-indigo-100">
              <BookmarkPlus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Student Portal Online Bookings</h2>
              <p className="text-xs text-slate-500">Reservations requested directly by students from their portal</p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              placeholder="Filter reservations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent text-xs w-full text-slate-800 placeholder-slate-400 focus:outline-none"
            />
          </div>
        </div>

        {filteredReservations.length === 0 ? (
          <div className="text-center py-8 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
            <p className="text-slate-500 font-medium text-sm">No Pending Student Reservations</p>
            <p className="text-xs text-slate-400 mt-1">When students request a book from their portal, it will instantly appear here for one-click fulfillment.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-700">
              <thead className="text-2xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">Book Title</th>
                  <th className="px-4 py-3">Student Name</th>
                  <th className="px-4 py-3">Student ID</th>
                  <th className="px-4 py-3">ISBN</th>
                  <th className="px-4 py-3">Request Date</th>
                  <th className="px-4 py-3 text-right">Quick Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredReservations.map((res) => (
                  <tr key={res.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-4 py-3.5 font-bold text-slate-900">{res.bookTitle}</td>
                    <td className="px-4 py-3.5 font-medium text-slate-700">{res.studentName}</td>
                    <td className="px-4 py-3.5 text-xs text-slate-500">{res.studentId}</td>
                    <td className="px-4 py-3.5 font-mono text-2xs text-slate-400">{res.isbn}</td>
                    <td className="px-4 py-3.5 text-xs text-slate-500">{res.requestDate}</td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleFulfillReservation(res)}
                          className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-xs flex items-center gap-1 transition-all"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Fulfill Issue</span>
                        </button>
                        <button
                          onClick={() => cancelReservation(res.id)}
                          className="bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 text-xs font-medium px-2.5 py-1.5 rounded-lg transition-colors"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Charts & Quick Actions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Borrowing Trends Chart */}
        <div className="lg:col-span-2 bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-bold text-slate-900">Monthly Circulation Trends</h2>
            </div>
            <span className="text-2xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
              Live Analytics
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorIssues" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '0.75rem', color: '#0f172a', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} 
                />
                <Area type="monotone" dataKey="issues" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorIssues)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown Donut */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Category Distribution</h2>
            <p className="text-xs text-slate-500">Inventory share by domain</p>
          </div>

          <div className="h-44 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} innerRadius={50} outerRadius={70} paddingAngle={4} dataKey="value">
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-2xs">
            {categoryData.map((cat, idx) => (
              <div key={cat.name} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                <span className="text-slate-600 font-medium truncate">{cat.name}:</span>
                <span className="font-bold text-slate-900">{cat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Issue History Table */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Recent Transaction History</h2>
          <button 
            onClick={() => navigate('/books')}
            className="text-xs font-semibold text-blue-600 hover:text-blue-500 flex items-center gap-1"
          >
            View All Inventory <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-700">
            <thead className="text-2xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3">Book Title</th>
                <th className="px-4 py-3">ISBN</th>
                <th className="px-4 py-3">Issue Date</th>
                <th className="px-4 py-3">Due Date</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {issues.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-6 text-xs text-slate-400">No active transactions logged</td>
                </tr>
              ) : (
                issues.slice(0, 5).map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-4 py-3 font-semibold text-slate-900">{tx.studentName} ({tx.studentId})</td>
                    <td className="px-4 py-3">{tx.bookTitle}</td>
                    <td className="px-4 py-3 text-2xs font-mono text-slate-400">{tx.isbn}</td>
                    <td className="px-4 py-3 text-xs text-slate-500">{tx.issueDate}</td>
                    <td className="px-4 py-3 text-xs text-slate-500">{tx.dueDate}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-2xs font-semibold ${
                        tx.status === 'Issued' ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}>
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}