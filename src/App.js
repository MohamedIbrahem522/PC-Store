import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Link,
  NavLink
} from "react-router-dom";
import ProductList from "./Products";
import ProductDetails from "./ProductDetails";
import Home from "./Home";
import products from "./productsdata";
import ProductCart from "./ProductCart";
import About from "./About";

function DemoNotice() {
  return (
    <div className="container mt-5 mb-5 text-center">
      <h1 className="adr">Demo only</h1>
      <p className="mt-3">
        Sign-in and registration are switched off in this public demo. There are
        no accounts, no payments and nothing is ordered.
      </p>
      <Link to="/products" className="btn btn-lg mt-2">
        Browse demo products
      </Link>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="App">
      <Router>
        <nav className="navbar navbar-expand-lg bg-dark">
          <div className="container">
            <Link className="navbar-brand" to="/" onClick={closeMenu}>
              PC Store <span className="demo-badge">Demo</span>
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              aria-controls="navbarNav"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className="navbar-toggler-icon" />
            </button>
            <div
              className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}
              id="navbarNav"
            >
              <ul className="navbar-nav">
                <li className="nav-item">
                  <NavLink className="nav-link" to="/" end onClick={closeMenu}>
                    Home
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/about" onClick={closeMenu}>
                    About
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    className="nav-link"
                    to="/products"
                    onClick={closeMenu}
                  >
                    Products
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
        </nav>
        <div className="demo-banner">
          Demo store: no real sign-in, no payments, nothing is ordered.
        </div>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route
              path="/products"
              element={<ProductList products={products} />}
            />
            <Route
              path="/products/:id"
              element={<ProductDetails products={products} />}
            />
            <Route path="/login" element={<DemoNotice />} />
            <Route path="/register" element={<DemoNotice />} />
            <Route
              path="/product/:id/price"
              element={<ProductCart products={products} />}
            />
          </Routes>
        </main>
      </Router>
    </div>
  );
}

export default App;
