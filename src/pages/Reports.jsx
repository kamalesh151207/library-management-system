// client/src/pages/Reports.jsx
import React from 'react';
import { FileText, Download, Table, BookOpen, Clock, Users } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import { exportInventoryPDF, exportToCSV } from '../utils/reportExporter';
import toast from 'react-hot-toast';

export default function Reports() {
  const { books, issues, students } = useLibrary();

  const handlePDFExport = () => {
    exportInventoryPDF(books);
    toast.success('Inventory PDF report downloaded!');
  };

  const handleCSVExport = () => {
    exportToCSV(books, 'Library_Books');
    toast.success('Inventory CSV exported!');
  };

  const handleIssuesCSV = () => {
    exportToCSV(issues, 'Borrowing_History');
    toast.success('Borrowing logs exported to CSV!');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl p-6 shadow-xs">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Reports & Data Exports</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Generate PDF document summaries and export raw data tables</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Books */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl p-6 space-y-4 shadow-xs">
          <div className="p-3 bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 rounded-xl w-fit">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 dark:text-white text-lg">Catalog Inventory</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Full list of {books.length} titles registered in the database</p>
          </div>
          <div className="space-y-2 pt-2">
            <button
              onClick={handlePDFExport}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-all"
            >
              <FileText className="w-4 h-4" />
              <span>Download PDF Report</span>
            </button>
            <button
              onClick={handleCSVExport}
              className="w-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-medium py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-all"
            >
              <Table className="w-4 h-4" />
              <span>Export CSV Data</span>
            </button>
          </div>
        </div>

        {/* Card 2: Borrowing History */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl p-6 space-y-4 shadow-xs">
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 rounded-xl w-fit">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 dark:text-white text-lg">Borrowing History</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Complete log of {issues.length} issue & return records</p>
          </div>
          <div className="pt-2">
            <button
              onClick={handleIssuesCSV}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Export Issues CSV</span>
            </button>
          </div>
        </div>

        {/* Card 3: Registered Students */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl p-6 space-y-4 shadow-xs">
          <div className="p-3 bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 rounded-xl w-fit">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 dark:text-white text-lg">Member Registry</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Directory of {students.length} registered students</p>
          </div>
          <div className="pt-2">
            <button
              onClick={() => {
                exportToCSV(students, 'Student_Directory');
                toast.success('Student directory exported!');
              }}
              className="w-full bg-amber-600 hover:bg-amber-500 text-white font-medium py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Export Members CSV</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}