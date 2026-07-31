import React, { useState, useEffect } from 'react';
import { getBooks, addBook } from '../services/api';

export default function Books() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Form State for Adding a New Book
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    category: '',
    status: 'Available',
  });

  // Fetch books on component mount
  useEffect(() => {
    fetchBooksData();
  }, []);

  const fetchBooksData = async () => {
    try {
      setLoading(true);
      const data = await getBooks();
      setBooks(data);
      setError(null);
    } catch (err) {
      console.error('Failed to load books:', err);
      setError('Failed to connect to server. Ensure Express is running on port 8000.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.author || !formData.isbn) {
      alert('Please fill in title, author, and ISBN.');
      return;
    }

    try {
      const newBook = await addBook(formData);
      setBooks((prev) => [...prev, newBook]);
      setFormData({ title: '', author: '', isbn: '', category: '', status: 'Available' });
      setShowModal(false);
    } catch (err) {
      alert('Error adding book to MongoDB Atlas. Check your server terminal.');
    }
  };

  return (
    <div style={{ padding: '24px', fontFamily: 'sans-serif' }}>
      {/* Header Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>Books Catalog</h1>
          <p style={{ color: '#666', margin: '4px 0 0 0' }}>Manage your library inventory directly synced with Cloud MongoDB</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          style={{
            backgroundColor: '#2563eb',
            color: '#fff',
            border: 'none',
            padding: '10px 18px',
            borderRadius: '8px',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          + Add New Title
        </button>
      </div>

      {/* Loading / Error Indicators */}
      {loading && <p style={{ color: '#2563eb' }}>Loading catalog from MongoDB...</p>}
      {error && <p style={{ color: '#dc2626', backgroundColor: '#fee2e2', padding: '12px', borderRadius: '6px' }}>{error}</p>}

      {/* Books Table / Grid */}
      {!loading && !error && (
        <div style={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e5e7eb', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
                <th style={{ padding: '12px 16px', fontSize: '14px', color: '#6b7280' }}>TITLE</th>
                <th style={{ padding: '12px 16px', fontSize: '14px', color: '#6b7280' }}>AUTHOR</th>
                <th style={{ padding: '12px 16px', fontSize: '14px', color: '#6b7280' }}>ISBN</th>
                <th style={{ padding: '12px 16px', fontSize: '14px', color: '#6b7280' }}>CATEGORY</th>
                <th style={{ padding: '12px 16px', fontSize: '14px', color: '#6b7280' }}>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {books.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ padding: '24px', textAlign: 'center', color: '#9ca3af' }}>
                    No books found in database. Click "+ Add New Title" to create one.
                  </td>
                </tr>
              ) : (
                books.map((book) => (
                  <tr key={book._id || book.isbn} style={{ borderBottom: '1px solid #f3f4f6' }}>
                    <td style={{ padding: '16px', fontWeight: '600', color: '#111827' }}>{book.title}</td>
                    <td style={{ padding: '16px', color: '#4b5563' }}>{book.author}</td>
                    <td style={{ padding: '16px', color: '#6b7280', fontFamily: 'monospace' }}>{book.isbn}</td>
                    <td style={{ padding: '16px', color: '#4b5563' }}>{book.category || 'General'}</td>
                    <td style={{ padding: '16px' }}>
                      <span
                        style={{
                          backgroundColor: book.status === 'Available' ? '#dcfce7' : '#fef3c7',
                          color: book.status === 'Available' ? '#166534' : '#92400e',
                          padding: '4px 10px',
                          borderRadius: '12px',
                          fontSize: '12px',
                          fontWeight: '600',
                        }}
                      >
                        {book.status || 'Available'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Title Modal Overlay */}
      {showModal && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
          }}
        >
          <div style={{ backgroundColor: '#fff', borderRadius: '12px', padding: '24px', width: '400px', maxWidth: '90%' }}>
            <h2 style={{ marginTop: 0, marginBottom: '16px', fontSize: '18px' }}>Add New Book to Cloud DB</h2>
            <form onSubmit={handleFormSubmit}>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '13px', marginBottom: '4px', fontWeight: 'bold' }}>Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
                  required
                />
              </div>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '13px', marginBottom: '4px', fontWeight: 'bold' }}>Author</label>
                <input
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
                  required
                />
              </div>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '13px', marginBottom: '4px', fontWeight: 'bold' }}>ISBN</label>
                <input
                  type="text"
                  name="isbn"
                  value={formData.isbn}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
                  required
                />
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', marginBottom: '4px', fontWeight: 'bold' }}>Category</label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  style={{ padding: '8px 14px', borderRadius: '6px', border: '1px solid #ccc', background: '#fff', cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ padding: '8px 14px', borderRadius: '6px', border: 'none', background: '#2563eb', color: '#fff', cursor: 'pointer' }}
                >
                  Save Book
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}