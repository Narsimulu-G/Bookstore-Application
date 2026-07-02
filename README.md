# AuraBooks - Interactive Bookstore Application

A premium, interactive single-page bookstore application built with **ReactJS**, **React Router**, and the **React Context API** for global state management. The interface features a modern dark-themed glassmorphism layout, a fluid dual-theme system (Light/Dark toggles), 3D book cover transitions, client-side validators, discount calculators, mock authentication, and delivery tracking.

---

## 🚀 Key Features

1. **Home / Landing Page**:
   - High-impact animated hero header with 3D stacked book cover designs.
   - Hand-curated bestselling releases filter.
   - Shop by category selectors.
   - Store benefits panel with vector icons.

2. **Catalog / Listing**:
   - Dynamic searching by title, author, or description.
   - Side filter navigation for filtering books by category/genre, price limits ($10 to $25), and star ratings (e.g. 4.5 & up).
   - Fast sorting dropdowns (Featured, price high/low, top rated, alphabetical).
   - Quick add-to-cart buttons directly from catalog lists.

3. **Book Details**:
   - Product-specific details grid displaying pages, publication date, and stock statuses.
   - Rating summaries and text-based customer reviews.
   - Interactive quantity adjuster panel.
   - In-memory customer review submission forms for authenticated users.

4. **Shopping Cart**:
   - Recalculating item listings with addition/subtraction triggers.
   - flat $5.99 shipping fees, automatically set to **FREE** for orders exceeding $35.00.
   - Coupon system: Enter code **`AURA20`** to receive a **20% discount** off the order subtotal.

5. **Step-by-Step Checkout**:
   - Dynamic steps indicating progress (Shipping Details -> Payments).
   - Address fields validation (ZIP codes, contact numbers validation).
   - Card formatting and input masks for card transactions, plus cash-on-delivery options.
   - Final invoice order confirmation screen displaying auto-generated Order IDs, address confirmations, and delivery dates.

6. **Order History & Delivery Tracker**:
   - Persisted orders history saved inside `localStorage`.
   - Simulated shipment status bars showing transit progress.

7. **Aesthetics & Modes**:
   - Dynamic dark/light mode toggle with smooth CSS variable color shifts.
   - Responsive design covering desktop, tablet, and mobile layouts.

---

## 🛠️ Project Setup & Installation

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### Install Steps
1. Navigate to the project root directory:
   ```bash
   cd "Bookstore Application"
   ```
2. Install all node packages:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open the link displayed in the terminal:
   `http://localhost:5173/`

---

## 📦 Tech Stack Detail
- **Core**: ReactJS (v19)
- **Routing**: React Router DOM (v6)
- **State Management**: React Context API
- **Icons**: Lucide React
- **Bundler**: Vite
- **Styling**: Modern CSS variables & media query layouts

---

## 💡 Mock Credentials for Testing
- **Login Email**: `test@example.com` (or any valid email format)
- **Login Password**: `123456` (minimum 6 characters)
- **Discount Coupon Code**: **`AURA20`** (20% off!)
