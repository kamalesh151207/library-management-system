import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowDownLeft, CheckCircle2, AlertCircle, BookOpen, 
  User, Calendar, Search, DollarSign 
} from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import { calculateFine } from '../utils/fineCalculator';

export default function ReturnBook() {
  const navigate = useNavigate();
  const { issues, returnBook } = useLibrary();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [error, setError] = useState('');
  const [returned, setReturned] = useState(false);

  // Filter active issued records only
  const activeIssues = issues.filter((i) => i.status === 'Issued');

  const filteredActiveIssues = activeIssues.filter((i) =>
    i.bookTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.isbn.includes(searchTerm)
  );

  const handleSelectIssue = (issue) => {
    setSelectedIssue(issue);
    setSearchTerm('');
    setError('');
  };

  const handleReturn = (e) => {
    e.preventDefault();
    setError('');

    if (!selectedIssue) {
      setError('Please select an active issued book record to proceed.');
      return;
    }

    const res = returnBook(selectedIssue.isbn);
    if (!res.success) {
      setError(res.message);
      return;
    }

    setReturned(true);
    setTimeout(() => {
      navigate('/dashboard');
    }, 1800);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl p-6 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <ArrowDownLeft className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Process Book Return</h1>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Select an active loan transaction to verify book, student details, and fine penalties</p>
        </div>
      </div>

      {error && (
        <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 rounded-xl p-4 flex items-center gap-3 text-rose-700 dark:text-rose-400 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {returned ? (
        <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 rounded-2xl p-8 text-center space-y-3 shadow-xs">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 dark:text-emerald-400 mx-auto" />
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Book Returned Successfully!</h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm">
            The book status has been updated to <strong className="text-emerald-700 dark:text-emerald-400">Available</strong> and student borrowing quota updated.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Step 1: Search Active Issues */}
          <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl p-6 shadow-xs space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Step 1: Locate Active Loan Record
            </h2>

            <div className="relative">
              <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5">
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by Student Name, ID, Book Title, or ISBN..."
                  className="bg-transparent text-sm w-full text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none"
                />
              </div>

              {/* Dropdown Menu */}
              {searchTerm && (
                <div className="absolute left-0 right-0 top-full mt-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg z-20 max-h-60 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700">
                  {filteredActiveIssues.length === 0 ? (
                    <p className="p-3.5 text-xs text-slate-400 text-center">No active issue record found matching your query.</p>
                  ) : (
                    filteredActiveIssues.map((issue) => (
                      <div
                        key={issue.id}
                        onClick={() => handleSelectIssue(issue)}
                        className="p-3.5 hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer flex items-center justify-between text-xs transition-colors"
                      >
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white">{issue.bookTitle}</p>
                          <p className="text-slate-500 dark:text-slate-400">Issued to: <strong className="text-slate-700 dark:text-slate-200">{issue.studentName}</strong> ({issue.studentId})</p>
                        </div>
                        <span className="font-mono text-2xs text-slate-400 bg-slate-100 dark:bg-slate-900 px-2 py-1 rounded">
                          {issue.isbn}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Step 2: Book & Student Verification Summary */}
          {selectedIssue ? (
            <form onSubmit={handleReturn} className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl p-6 shadow-xs space-y-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Step 2: Verify Return & Fine Details
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Book Details */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-700 space-y-2">
                  <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-wider">
                    <BookOpen className="w-4 h-4" />
                    <span>Book Information</span>
                  </div>
                  <div className="pt-1">
                    <p className="font-bold text-slate-900 dark:text-white text-base">{selectedIssue.bookTitle}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">ISBN: {selectedIssue.isbn}</p>
                  </div>
                </div>

                {/* Student Details */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-700 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider">
                    <User className="w-4 h-4" />
                    <span>Borrower Details</span>
                  </div>
                  <div className="pt-1">
                    <p className="font-bold text-slate-900 dark:text-white text-base">{selectedIssue.studentName}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Student ID: {selectedIssue.studentId}</p>
                  </div>
                </div>
              </div>

              {/* Dates Summary */}
              <div className="p-4 rounded-xl bg-amber-50/50 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-700 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>Issued Date: <strong>{selectedIssue.issueDate}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>Scheduled Due Date: <strong className="text-amber-800 dark:text-amber-300">{selectedIssue.dueDate}</strong></span>
                </div>
              </div>

              {/* Dynamic Fine Calculation Section */}
              {(() => {
                const fineInfo = calculateFine(selectedIssue.dueDate, 10); // ₹10 fine per overdue day
                return (
                  <div className="space-y-4">
                    {fineInfo.isOverdue ? (
                      <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-300 text-xs flex justify-between items-center">
                        <div>
                          <p className="font-bold text-sm">Overdue Penalty Notice</p>
                          <p className="mt-0.5">This book is overdue by <strong>{fineInfo.overdueDays} days</strong>.</p>
                        </div>
                        <div className="text-right">
                          <span className="text-2xl font-extrabold text-rose-600 dark:text-rose-400">₹{fineInfo.amount}</span>
                          <p className="text-2xs uppercase tracking-wider font-semibold text-rose-500 dark:text-rose-400">Fine Amount</p>
                        </div>
                      </div>
                    ) : (
                      <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span>Returned on time. No overdue fine applied.</span>
                      </div>
                    )}
                  </div>
                );
              })()}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedIssue(null)}
                  className="w-1/3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-medium py-3 rounded-xl text-sm transition-colors"
                >
                  Change Selection
                </button>
                <button
                  type="submit"
                  className="w-2/3 bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-3 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition-all"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirm Return Process</span>
                </button>
              </div>
            </form>
          ) : (
            /* Active Loan Selection List */
            <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl p-6 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Active Issued Loans ({activeIssues.length})</h3>
              
              {activeIssues.length === 0 ? (
                <p className="text-xs text-slate-400 py-4 text-center">There are currently no books marked as issued.</p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-700">
                  {activeIssues.map((issue) => (
                    <div key={issue.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white text-sm">{issue.bookTitle}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Borrower: <strong className="text-slate-700 dark:text-slate-200">{issue.studentName}</strong> ({issue.studentId}) • Due: {issue.dueDate}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSelectIssue(issue)}
                        className="bg-blue-50 hover:bg-blue-600 dark:bg-blue-950/50 dark:hover:bg-blue-600 border border-blue-200 dark:border-blue-900 text-blue-700 dark:text-blue-300 hover:text-white dark:hover:text-white font-semibold text-xs px-3.5 py-1.5 rounded-xl transition-all self-start sm:self-auto"
                      >
                        Select for Return
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}