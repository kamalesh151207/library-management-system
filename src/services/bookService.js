// client/src/services/bookService.js

const DEFAULT_BOOKS = [
  { id: '1', title: 'Clean Code', author: 'Robert C. Martin', isbn: '978-0132350884', category: 'Software Engineering', status: 'Available' },
  { id: '2', title: 'Design Patterns', author: 'Erich Gamma', isbn: '978-0201633610', category: 'Software Engineering', status: 'Issued' },
  { id: '3', title: 'Artificial Intelligence', author: 'Stuart Russell', isbn: '978-0134610993', category: 'AI & Data Science', status: 'Available' },
];

// Helper to get books from browser storage
export const getBooks = async () => {
  const saved = localStorage.getItem('lib_books');
  if (!saved) {
    localStorage.setItem('lib_books', JSON.stringify(DEFAULT_BOOKS));
    return DEFAULT_BOOKS;
  }
  return JSON.parse(saved);
};

// Helper to append a new book
export const addBook = async (bookData) => {
  const currentBooks = await getBooks();
  
  const newBook = {
    id: Date.now().toString(),
    title: bookData.title,
    author: bookData.author,
    isbn: bookData.isbn,
    category: bookData.category || 'Software Engineering',
    status: 'Available', // Always set new books as Available
  };

  const updatedBooks = [newBook, ...currentBooks];
  localStorage.setItem('lib_books', JSON.stringify(updatedBooks));
  
  return newBook;
};