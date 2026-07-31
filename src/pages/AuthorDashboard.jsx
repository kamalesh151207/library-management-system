import React, { useState, useEffect } from 'react';
import { getBooks, addBook } from '../services/api';

export default function AuthorDashboard() {
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Form State for Author Publishing
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: '',
    description: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const books = await getBooks();

      // Group books by author
      const authorMap = {};
      books.forEach((book) => {
        if (book.author) {
          if (!authorMap[book.author]) {
            authorMap[book.author] = {
              name: book.author,
              bookCount: 1,
              books: [book.title],
            };
          } else {
            authorMap[book.author].bookCount += 1;
            authorMap[book.author].books.push(book.title);
          }
        }
      });

      setAuthors(Object.values(authorMap));
      setError(null);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Could not connect to database server.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePublishBook = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.author) {
      alert('Please fill in both Title and Author name.');
      return;
    }

    try {
      setSubmitting(true);
      await addBook(formData);
      
      // Reset form and close modal
      setFormData({ title: '', author: '', genre: '', description: '' });
      setIsModalOpen(false);

      // Refresh authors and books from MongoDB
      await fetchData();
    } catch (err) {
      console.error('Failed to publish book:', err);
      alert('Failed to save book to database.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ padding: '24px', fontFamily: 'sans-serif', maxWidth: '1100px', margin: '0 auto' }}>
      {/* Header & Publish Button */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>Author Portal</h1>
          <p style={{ color: '#666', margin: '4px 0 0 0' }}>
            Manage author profiles and publish new titles to the catalog
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          style={{
            backgroundColor: '#2563eb',
            color: '#ffffff',
            padding: '10px 18px',
            borderRadius: '8px',
            border: 'none',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '14px',
            boxShadow: '0 2px 4px rgba(37, 99, 235, 0.2)',
          }}
        >
          + Publish New Book
        </button>
      </div>

      {/* Loading & Error States */}
      {loading && <p style={{ color: '#2563eb' }}>Loading authors from MongoDB...</p>}
      {error && (
        <p style={{ color: '#dc2626', backgroundColor: '#fee2e2', padding: '12px', borderRadius: '6px' }}>
          {error}
        </p>
      )}

      {/* Authors Card Grid */}
      {!loading && !error && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
          {authors.length === 0 ? (
            <p style={{ color: '#9ca3af' }}>No authors found. Click "Publish New Book" to publish the first title!</p>
          ) : (
            authors.map((author, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  padding: '20px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      backgroundColor: '#eff6ff',
                      color: '#2563eb',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 'bold',
                      fontSize: '18px',
                    }}
                  >
                    {author.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold', color: '#111827' }}>{author.name}</h3>
                    <span style={{ fontSize: '12px', color: '#6b7280' }}>
                      {author.bookCount} {author.bookCount === 1 ? 'Book' : 'Books'} Published
                    </span>
                  </div>
                </div>

                <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '12px', marginTop: '8px' }}>
                  <p style={{ margin: '0 0 6px 0', fontSize: '11px', color: '#9ca3af', fontWeight: 'bold' }}>
                    PUBLISHED TITLES
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: '#374151' }}>
                    {author.books.map((title, i) => (
                      <li key={i} style={{ marginBottom: '4px' }}>{title}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Publish Book Modal */}
      {isModalOpen && (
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
          <div
            style={{
              backgroundColor: '#fff',
              padding: '24px',
              borderRadius: '12px',
              width: '100%',
              maxWidth: '450px',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
            }}
          >
            <h2 style={{ margin: '0 0 16px 0', fontSize: '20px', fontWeight: 'bold' }}>Publish a New Book</h2>

            <form onSubmit={handlePublishBook} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', marginBottom: '4px' }}>Book Title *</label>
                <input
                  type="text"
                  name="title"
                  placeholder="e.g. Clean Code"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #d1d5db', boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', marginBottom: '4px' }}>Author Name *</label>
                <input
                  type="text"
                  name="author"
                  placeholder="e.g. Robert C. Martin"
                  value={formData.author}
                  onChange={handleInputChange}
                  required
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #d1d5db', boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', marginBottom: '4px' }}>Genre</label>
                <input
                  type="text"
                  name="genre"
                  placeholder="e.g. Technology / Software"
                  value={formData.genre}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #d1d5db', boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', marginBottom: '4px' }}>Description</label>
                <textarea
                  name="description"
                  placeholder="Brief overview of the book..."
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #d1d5db', boxSizing: 'border-box', fontFamily: 'inherit' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  style={{ padding: '8px 16px', borderRadius: '6px', border: '1px solid #d1d5db', backgroundColor: '#fff', cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  style={{ padding: '8px 16px', borderRadius: '6px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }}
                >
                  {submitting ? 'Publishing...' : 'Publish Book'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}