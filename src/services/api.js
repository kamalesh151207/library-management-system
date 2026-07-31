// client/src/services/api.js

export const getBooks = async () => {
  const response = await fetch('http://localhost:8000/api/books');
  if (!response.ok) throw new Error('Failed to fetch books');
  return await response.json();
};

// ADD THIS EXPORT:
export const addBook = async (bookData) => {
  const response = await fetch('http://localhost:8000/api/books', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(bookData),
  });
  if (!response.ok) throw new Error('Failed to add book');
  return await response.json();
};