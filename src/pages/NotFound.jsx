// client/src/pages/NotFound.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 text-center">
      <h1 className="text-6xl font-extrabold text-blue-500">404</h1>
      <p className="text-xl font-bold text-white mt-2">Page Not Found</p>
      <p className="text-slate-400 text-sm mt-1 max-w-sm">The route you are looking for does not exist or has been moved.</p>
      <Link
        to="/dashboard"
        className="mt-6 bg-blue-600 hover:bg-blue-500 text-white font-medium px-6 py-2.5 rounded-xl text-sm transition-all"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}