// client/src/pages/StudentPortal.jsx
import React, { useState } from 'react';
import { useLibrary } from '../context/LibraryContext';
import { BookOpen, User, Calendar, LogOut, BookmarkPlus, Check, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function StudentPortal() {
  const navigate = useNavigate();
  const { books, issues, reservations, reserveBook, cancelReservation } = useLibrary();

  const currentStudent = { id: 'STU-001', name: 'Kamalesh' };
  const [message, setMessage] = useState({ type: '', text: '' });

  const myIssuedBooks = issues.filter((i) => i.studentId === currentStudent.id && i.status === 'Issued');
  const myReservations = reservations.filter((r) => r.studentId === currentStudent.id);

  const handleReserve = (isbn) => {
    setMessage({ type: '', text: '' });
    const res = reserveBook({
      studentId: currentStudent.id,
      studentName: currentStudent.name,
      isbn,
    });

    if (!res.success) {
      setMessage({ type: 'error', text: res.message });
      return;
    }

    setMessage({ type: 'success', text: 'Book reserved successfully!' });
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 space-y-6">
      <header className="max-w-5xl mx-auto flex items-center justify-between bg-white border border-slate-200 p-4 rounded-2xl shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-600 text-white rounded-xl shadow-md shadow-blue-600/20">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-slate-900 text-base">{currentStudent.name} ({currentStudent.id})</h1>
            <p className="text-xs text-slate-500">Student Portal & Online Reservations</p>
          </div>
        </div>
        <button
          onClick={() => navigate('/landing')}
          className="flex items-center gap-2 text-xs font-medium text-rose-600 bg-rose-50 px-3 py-1.5 rounded-lg border border-rose-100 hover:bg-rose-100 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Exit</span>
        </button>
      </header>

      <main className="max-w-5xl mx-auto space-y-6">
        {message.text && (
          <div className={`p-4 rounded-xl text-sm border flex items-center gap-2 ${
            message.type === 'success' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'
          }`}>
            {message.type === 'success' ? <Check className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
            <span>{message.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs space-y-3">
            <h2 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span>My Issued Books ({myIssuedBooks.length})</span>
            </h2>
            <div className="divide-y divide-slate-100">
              {myIssuedBooks.length === 0 ? (
                <p className="text-xs text-slate-400 py-3">No active borrowed books.</p>
              ) : (
                myIssuedBooks.map((item) => (
                  <div key={item.id} className="py-2.5 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-semibold text-slate-900">{item.bookTitle}</p>
                      <p className="text-slate-400 font-mono">ISBN: {item.isbn}</p>
                    </div>
                    <span className="text-2xs text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200 font-medium">
                      Due: {item.dueDate}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs space-y-3">
            <h2 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <BookmarkPlus className="w-4 h-4 text-emerald-600" />
              <span>My Requested Reservations ({myReservations.length})</span>
            </h2>
            <div className="divide-y divide-slate-100">
              {myReservations.length === 0 ? (
                <p className="text-xs text-slate-400 py-3">No active book reservations.</p>
              ) : (
                myReservations.map((res) => (
                  <div key={res.id} className="py-2.5 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-semibold text-slate-900">{res.bookTitle}</p>
                      <p className="text-slate-400">Requested on: {res.requestDate}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xs text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200 font-medium">
                        {res.status}
                      </span>
                      <button
                        onClick={() => cancelReservation(res.id)}
                        className="text-rose-600 hover:underline text-2xs"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs space-y-4">
          <h2 className="font-bold text-slate-900 text-lg flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-600" />
            <span>Browse & Book Library Titles</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {books.map((b) => {
              const isAvailable = b.status === 'Available';
              const isReserved = myReservations.some((r) => r.isbn === b.isbn);

              return (
                <div key={b.id} className="p-4 border border-slate-200 rounded-xl bg-slate-50/50 flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="font-bold text-slate-900 text-sm">{b.title}</p>
                    <p className="text-xs text-slate-500">{b.author} • {b.category}</p>
                    <p className="text-2xs font-mono text-slate-400">ISBN: {b.isbn}</p>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className={`text-2xs font-semibold px-2.5 py-0.5 rounded-full ${
                      isAvailable ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {b.status}
                    </span>

                    {isReserved ? (
                      <span className="text-xs text-blue-600 font-medium flex items-center gap-1 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200">
                        <Check className="w-3.5 h-3.5" /> Reserved
                      </span>
                    ) : (
                      <button
                        disabled={!isAvailable}
                        onClick={() => handleReserve(b.isbn)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all shadow-xs ${
                          isAvailable
                            ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/20'
                            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        Book Now
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}