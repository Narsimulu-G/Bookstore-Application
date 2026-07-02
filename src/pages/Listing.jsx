import React from 'react';
import { useBooks } from '../context/BookContext';
import BookCard from '../components/BookCard';
import { Search, Filter, RotateCcw, Star } from 'lucide-react';
import '../styles/Listing.css';

const Listing = () => {
  const {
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
    resetFilters
  } = useBooks();

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  const ratingsFilter = [
    { value: 0, label: "Any Rating" },
    { value: 4.5, label: "4.5 & Above" },
    { value: 4.0, label: "4.0 & Above" },
    { value: 3.5, label: "3.5 & Above" }
  ];

  return (
    <div className="listing-layout">
      {/* Filters Sidebar */}
      <aside className="glass-card listing-filters-sidebar">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.2rem', fontFamily: 'var(--font-primary)' }}>
            <Filter size={18} />
            <span>Filters</span>
          </h3>
          <button onClick={resetFilters} className="action-btn" title="Reset Filters" style={{ padding: '4px' }}>
            <RotateCcw size={16} />
          </button>
        </div>

        {/* Category Filter */}
        <div className="filter-section">
          <h4 className="filter-title">Genres</h4>
          <div className="filter-categories-list">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedCategory(cat)}
                className={`category-filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Price Slider */}
        <div className="filter-section">
          <h4 className="filter-title">Max Price</h4>
          <div className="price-slider-wrapper">
            <input
              type="range"
              min="200"
              max="1000"
              step="10"
              value={maxPrice}
              onChange={(e) => setMaxPrice(parseFloat(e.target.value))}
              className="price-slider"
            />
            <div className="price-values">
              <span>₹200</span>
              <span style={{ color: 'var(--primary)', fontWeight: '700' }}>₹{maxPrice}</span>
              <span>₹1000</span>
            </div>
          </div>
        </div>

        {/* Rating Filter */}
        <div className="filter-section">
          <h4 className="filter-title">Customer Reviews</h4>
          <div className="rating-filter-options">
            {ratingsFilter.map((rate, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedRating(rate.value)}
                className={`rating-filter-row ${selectedRating === rate.value ? 'active' : ''}`}
              >
                {rate.value > 0 && (
                  <div className="rating-stars" style={{ display: 'inline-flex' }}>
                    <Star size={14} className="fill-star" style={{ fill: 'var(--accent)' }} />
                  </div>
                )}
                <span>{rate.label}</span>
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Results Pane */}
      <section className="listing-results-container">
        <header className="listing-header">
          {/* Search bar */}
          <div className="search-input-wrapper">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search by title, author, description..."
              className="input-field search-bar-input"
              value={searchQuery}
              onChange={handleSearchChange}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', flexWrap: 'wrap' }}>
            <span className="results-count">
              Showing {filteredBooks.length} results
            </span>

            {/* Sorting */}
            <div className="sorting-wrapper">
              <label htmlFor="sort-select" className="form-label" style={{ fontSize: '0.85rem' }}>Sort by:</label>
              <select
                id="sort-select"
                className="input-field"
                style={{ padding: '0.4rem 0.8rem', fontSize: '0.9rem' }}
                value={sortBy}
                onChange={handleSortChange}
              >
                <option value="featured">Featured</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="title-a-z">Title: A to Z</option>
              </select>
            </div>
          </div>
        </header>

        {/* Books Grid */}
        {filteredBooks.length === 0 ? (
          <div className="glass-card empty-results">
            <RotateCcw size={48} style={{ color: 'var(--text-muted)' }} />
            <h3 style={{ fontFamily: 'var(--font-primary)', fontSize: '1.4rem' }}>No Books Found</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              We couldn't find any books matching your active search filters.
            </p>
            <button onClick={resetFilters} className="btn btn-primary" style={{ marginTop: 'var(--spacing-xs)' }}>
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid-3">
            {filteredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Listing;
