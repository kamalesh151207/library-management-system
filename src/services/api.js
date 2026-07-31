// client/src/services/api.js

const BASE_URL = import.meta.env.VITE_API_URL 
  ? `${import.meta.env.VITE_API_URL}/api/books`
  : 'https://library-management-system-vcgc.onrender.com/api/books';

export const getBooks = async () => {
  const response = await fetch(BASE_URL);
  if (!response.ok) throw new Error('Failed to fetch books');
  return await response.json();
};

export const addBook = async (bookData) => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(bookData),
  });
  if (!response.ok) throw new Error('Failed to add book');
  return await response.json();
};