import React, { createContext, useContext, useState, useMemo } from 'react';
import { booksData } from '../data/booksData';

const BookContext = createContext();

export const useBooks = () => useContext(BookContext);

export const BookProvider = ({ children }) => {
  const [books] = useState(booksData);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(1000); // Default max price slider limit
  const [selectedRating, setSelectedRating] = useState(0); // 0 means any rating
  const [sortBy, setSortBy] = useState('featured');

  // Categories list derived from mock data
  const categories = useMemo(() => {
    const list = new Set(booksData.map((book) => book.category));
    return ['All', ...Array.from(list)];
  }, []);

  // Compute filtered and sorted books
  const filteredBooks = useMemo(() => {
    let result = [...books];

    // Filter by Search Query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (book) =>
          book.title.toLowerCase().includes(query) ||
          book.author.toLowerCase().includes(query) ||
          book.description.toLowerCase().includes(query)
      );
    }

    // Filter by Category
    if (selectedCategory !== 'All') {
      result = result.filter((book) => book.category === selectedCategory);
    }

    // Filter by Max Price
    result = result.filter((book) => book.price <= maxPrice);

    // Filter by Rating
    if (selectedRating > 0) {
      result = result.filter((book) => book.rating >= selectedRating);
    }

    // Sort Books
    if (sortBy === 'price-low-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high-low') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'title-a-z') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [books, searchQuery, selectedCategory, maxPrice, selectedRating, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setMaxPrice(1000);
    setSelectedRating(0);
    setSortBy('featured');
  };

  const getBookById = (id) => {
    return books.find((book) => book.id === parseInt(id));
  };

  const addReviewToBook = (bookId, review) => {
    // Add review locally to book
    const book = books.find((b) => b.id === parseInt(bookId));
    if (book) {
      if (!book.reviews) book.reviews = [];
      const newReview = {
        id: book.reviews.length + 1,
        ...review,
        date: new Date().toISOString().split('T')[0]
      };
      book.reviews = [newReview, ...book.reviews];
      
      // Re-calculate average rating
      const totalRating = book.reviews.reduce((sum, r) => sum + r.rating, 0);
      book.rating = parseFloat((totalRating / book.reviews.length).toFixed(1));
    }
  };

  const value = {
    books,
    categories,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    maxPrice,
    setMaxPrice,
    selectedRating,
    setSelectedRating,
    sortBy,
    setSortBy,
    filteredBooks,
    resetFilters,
    getBookById,
    addReviewToBook
  };

  return <BookContext.Provider value={value}>{children}</BookContext.Provider>;
};
