// client/src/pages/Students.jsx
import React, { useState } from 'react';
import { Plus, Phone, BookOpen, UserCheck } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';

export default function Students() {
  const { students, addStudent } = useLibrary();
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({ id: '', name: '', dept: 'EEE', phone: '' });

  const handleAddStudent = (e) => {
    e.preventDefault();
    addStudent(formData);
    setFormData({ id: '', name: '', dept: 'EEE', phone: '' });
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Registered Members</h1>
          <p className="text-slate-500 text-sm mt-0.5">Manage student accounts and active borrowing status</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-md shadow-blue-600/20 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Member</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {students.map((student) => (
          <div key={student.id} className="bg-white border border-slate-200/80 rounded-2xl p-5 space-y-4 shadow-xs hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center font-bold">
                {student.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">{student.name}</h3>
                <p className="text-xs text-slate-500">{student.id} • {student.dept}</p>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>+91 {student.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                <span>Books Issued: <strong className="text-slate-900">{student.booksIssued}</strong></span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 w-full max-w-md space-y-4 shadow-xl">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-blue-600" />
              <span>Register New Member</span>
            </h2>

            <form onSubmit={handleAddStudent} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Student ID</label>
                <input
                  type="text"
                  required
                  placeholder="STU-003"
                  value={formData.id}
                  onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-blue-600 focus:bg-white mt-1"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-blue-600 focus:bg-white mt-1"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Department</label>
                <input
                  type="text"
                  required
                  placeholder="EEE"
                  value={formData.dept}
                  onChange={(e) => setFormData({ ...formData, dept: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-blue-600 focus:bg-white mt-1"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Phone Number</label>
                <input
                  type="text"
                  required
                  placeholder="9952159986"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-blue-600 focus:bg-white mt-1"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="w-1/2 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 rounded-xl text-sm transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 bg-blue-600 hover:bg-blue-500 text-white py-2 rounded-xl text-sm font-medium shadow-md shadow-blue-600/20"
                >
                  Save Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}