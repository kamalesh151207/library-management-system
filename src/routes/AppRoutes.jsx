// client/src/routes/AppRoutes.jsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from '../layouts/AdminLayout';
import LandingPage from '../pages/LandingPage';
import StudentPortal from '../pages/StudentPortal';
import AuthorDashboard from '../pages/AuthorDashboard';
import Dashboard from '../pages/Dashboard';
import Books from '../pages/Books';
import AddBook from '../pages/AddBook';
import IssueBook from '../pages/IssueBook';
import ReturnBook from '../pages/ReturnBook';
import Students from '../pages/Students';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/landing" element={<LandingPage />} />
      <Route path="/student-portal" element={<StudentPortal />} />
      <Route path="/author-dashboard" element={<AuthorDashboard />} />

      <Route element={<AdminLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/books" element={<Books />} />
        <Route path="/add-book" element={<AddBook />} />
        <Route path="/issue-book" element={<IssueBook />} />
        <Route path="/return-book" element={<ReturnBook />} />
        <Route path="/students" element={<Students />} />
      </Route>

      <Route path="*" element={<Navigate to="/landing" replace />} />
    </Routes>
  );
}