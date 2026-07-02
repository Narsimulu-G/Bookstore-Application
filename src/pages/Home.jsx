import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useBooks } from '../context/BookContext';
import BookCard from '../components/BookCard';
import {
  Compass,
  Rocket,
  Cpu,
  Book,
  Truck,
  CreditCard,
  Headphones,
  Leaf,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import '../styles/Home.css';

const Home = () => {
  const { books, setSelectedCategory } = useBooks();
  const navigate = useNavigate();

  // Get top 4 rated books for featured section
  const featuredBooks = [...books]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    navigate('/books');
  };

  const categoriesData = [
    { name: "Fiction", count: "4 books", icon: <Book size={24} /> },
    { name: "Sci-Fi", count: "3 books", icon: <Rocket size={24} /> },
    { name: "Mystery", count: "3 books", icon: <Compass size={24} /> },
    { name: "Non-Fiction", count: "3 books", icon: <Cpu size={24} /> }
  ];

  const benefitsData = [
    {
      title: "Free Express Shipping",
      desc: "Get your favorite books delivered in 2-3 business days at no extra cost for orders over $35.",
      icon: <Truck size={24} />
    },
    {
      title: "Secure Checkouts",
      desc: "Every transaction is fortified with industry-leading encryption protocols. 100% safe purchase.",
      icon: <CreditCard size={24} />
    },
    {
      title: "Dedicated Support",
      desc: "Our friendly team of bookworms is available around the clock to help with any inquiries.",
      icon: <Headphones size={24} />
    },
    {
      title: "Eco-Friendly Books",
      desc: "All our book prints use certified recycled papers and eco-sustainable soy-based inks.",
      icon: <Leaf size={24} />
    }
  ];

  return (
    <div className="home-container">
      {/* Hero Banner */}
      <header className="hero-section">
        <div className="hero-content">
          <span className="hero-subtitle">
            <Sparkles size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
            Est. 2026 Library
          </span>
          <h1 className="hero-title">
            Step Into <span>New Worlds</span> of Imagination
          </h1>
          <p className="hero-description">
            Discover a curated collection of literary masterpieces, mind-bending science fiction, gripping thrillers, and peak performance guides. Beautifully printed, carefully packaged.
          </p>
          <div className="hero-actions">
            <Link to="/books" className="btn btn-primary">
              <span>Explore Catalog</span>
              <ArrowRight size={16} />
            </Link>
            <button onClick={() => handleCategoryClick('All')} className="btn btn-secondary">
              Browse Categories
            </button>
          </div>
        </div>

        <div className="hero-image-pane">
          <div className="book-stack-3d">
            <div className="stacked-book-cover" title="The Midnight Library"></div>
            <div className="stacked-book-cover" title="Stellar Horizon"></div>
            <div className="stacked-book-cover" title="Silent Echoes"></div>
          </div>
        </div>
      </header>

      {/* Book Categories */}
      <section className="categories-section">
        <div className="section-header">
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">Find precisely what you want from our distinct, curated collections</p>
        </div>
        <div className="categories-grid">
          {categoriesData.map((cat, idx) => (
            <div key={idx} onClick={() => handleCategoryClick(cat.name)} className="category-card">
              <div className="category-icon-wrapper">
                {cat.icon}
              </div>
              <h3 className="category-name">{cat.name}</h3>
              <span className="category-count">{cat.count}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Books */}
      <section className="featured-section">
        <div className="section-header">
          <h2 className="section-title">Bestselling Releases</h2>
          <p className="section-subtitle">Highly acclaimed and top-rated customer favorites this month</p>
        </div>
        <div className="grid-4 featured-books-grid">
          {featuredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* Store Benefits */}
      <section className="benefits-section" style={{ marginBottom: 'var(--spacing-md)' }}>
        <div className="section-header">
          <h2 className="section-title">The AuraBooks Experience</h2>
          <p className="section-subtitle">Why readers around the globe trust us with their reading journeys</p>
        </div>
        <div className="benefits-grid">
          {benefitsData.map((benefit, idx) => (
            <div key={idx} className="benefit-card">
              <div className="benefit-icon">{benefit.icon}</div>
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-desc">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
