// client/src/context/LibraryContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const LibraryContext = createContext();

const defaultBooks = [
  { id: '1', title: 'Clean Code', author: 'Robert C. Martin', isbn: '978-0132350884', category: 'Software Engineering', status: 'Available' },
  { id: '2', title: 'Design Patterns', author: 'Erich Gamma', isbn: '978-0201633610', category: 'Software Engineering', status: 'Issued' },
  { id: '3', title: 'Artificial Intelligence', author: 'Stuart Russell', isbn: '978-0134610993', category: 'AI & Data Science', status: 'Available' },
];

const defaultStudents = [
  { id: 'STU-001', name: 'Kamalesh', dept: 'EEE', phone: '9952159986', booksIssued: 1 },
  { id: 'STU-002', name: 'Anita Roy', dept: 'Computer Science', phone: '9876543210', booksIssued: 0 },
];

const defaultIssues = [
  { id: 'ISSUE-1', studentId: 'STU-001', studentName: 'Kamalesh', isbn: '978-0201633610', bookTitle: 'Design Patterns', issueDate: '2026-07-20', dueDate: '2026-08-03', status: 'Issued' },
];

export function LibraryProvider({ children }) {
  const [books, setBooks] = useState(() => {
    try {
      const saved = localStorage.getItem('lib_books');
      return saved ? JSON.parse(saved) : defaultBooks;
    } catch {
      return defaultBooks;
    }
  });

  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem('lib_students');
      return saved ? JSON.parse(saved) : defaultStudents;
    } catch {
      return defaultStudents;
    }
  });

  const [issues, setIssues] = useState(() => {
    try {
      const saved = localStorage.getItem('lib_issues');
      return saved ? JSON.parse(saved) : defaultIssues;
    } catch {
      return defaultIssues;
    }
  });

  const [reservations, setReservations] = useState(() => {
    try {
      const saved = localStorage.getItem('lib_reservations');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('lib_books', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('lib_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('lib_issues', JSON.stringify(issues));
  }, [issues]);

  useEffect(() => {
    localStorage.setItem('lib_reservations', JSON.stringify(reservations));
  }, [reservations]);

  const addBook = (newBook) => {
    const book = {
      id: Date.now().toString(),
      title: newBook.title,
      author: newBook.author,
      isbn: newBook.isbn,
      category: newBook.category || 'Software Engineering',
      status: 'Available',
    };
    setBooks((prev) => [book, ...prev]);
  };

  const addStudent = (newStudent) => {
    const student = { ...newStudent, booksIssued: 0 };
    setStudents((prev) => [student, ...prev]);
  };

  const issueBook = ({ studentId, isbn, dueDate }) => {
    const book = books.find((b) => b.isbn === isbn);
    const student = students.find((s) => s.id === studentId);

    if (!book || book.status !== 'Available') {
      return { success: false, message: 'Book is not available for issue!' };
    }
    if (!student) {
      return { success: false, message: 'Student ID not found!' };
    }

    const newIssue = {
      id: `ISSUE-${Date.now()}`,
      studentId: student.id,
      studentName: student.name,
      isbn: book.isbn,
      bookTitle: book.title,
      issueDate: new Date().toISOString().split('T')[0],
      dueDate,
      status: 'Issued',
    };

    setIssues((prev) => [newIssue, ...prev]);
    setBooks((prev) => prev.map((b) => (b.isbn === isbn ? { ...b, status: 'Issued' } : b)));
    setStudents((prev) => prev.map((s) => (s.id === studentId ? { ...s, booksIssued: s.booksIssued + 1 } : s)));

    // Clear any reservation matching this book
    setReservations((prev) => prev.filter((r) => r.isbn !== isbn));

    return { success: true };
  };

  const returnBook = (isbn) => {
    const activeIssue = issues.find((i) => i.isbn === isbn && i.status === 'Issued');

    if (!activeIssue) {
      return { success: false, message: 'No active issue record found for this ISBN.' };
    }

    setIssues((prev) => prev.map((i) => (i.id === activeIssue.id ? { ...i, status: 'Returned' } : i)));
    setBooks((prev) => prev.map((b) => (b.isbn === isbn ? { ...b, status: 'Available' } : b)));
    setStudents((prev) => prev.map((s) => (s.id === activeIssue.studentId ? { ...s, booksIssued: Math.max(0, s.booksIssued - 1) } : s)));

    return { success: true };
  };

  const reserveBook = ({ studentId, studentName, isbn }) => {
    const book = books.find((b) => b.isbn === isbn);
    if (!book) return { success: false, message: 'Book not found!' };

    const existing = reservations.find((r) => r.isbn === isbn && r.studentId === studentId);
    if (existing) return { success: false, message: 'You have already reserved this book!' };

    const newReservation = {
      id: `RES-${Date.now()}`,
      studentId,
      studentName,
      isbn: book.isbn,
      bookTitle: book.title,
      requestDate: new Date().toISOString().split('T')[0],
      status: 'Pending',
    };

    setReservations((prev) => [newReservation, ...prev]);
    return { success: true };
  };

  const cancelReservation = (reservationId) => {
    setReservations((prev) => prev.filter((r) => r.id !== reservationId));
    return { success: true };
  };

  return (
    <LibraryContext.Provider
      value={{
        books,
        students,
        issues,
        reservations,
        addBook,
        addStudent,
        issueBook,
        returnBook,
        reserveBook,
        cancelReservation,
      }}
    >
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  return useContext(LibraryContext);
}