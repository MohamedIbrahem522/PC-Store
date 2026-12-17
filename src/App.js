import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Link,
  NavLink,
  useLocation
} from "react-router-dom";
import ProductList from "./Products";
import ProductDetails from "./ProductDetails";
import Home from "./Home";
import products from "./productsdata";
import ProductCart from "./ProductCart";
import About from "./About";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function DemoNotice() {
  return (
    <div className="container">
      <div className="about-wrap">
        <span className="eyebrow">Demo only</span>
        <h1>Sign-in is switched off</h1>
        <p>
          This public demo has no accounts, no payments and nothing is ordered.
          Everything in the catalogue is browsable without signing in.
        </p>
        <Link to="/products" className="btn btn-accent btn-lg mt-2">
          Browse products
        </Link>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>PC Store demo · React storefront by Mohamed Ibrahem</span>
        <span>No sign-in · no payments · nothing is ordered</span>
      </div>
    </footer>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="App">
      <Router>
        <ScrollToTop />
        <header className="site-header">
          <div className="container header-inner">
            <Link className="brand" to="/" onClick={closeMenu}>
              PC Store<span className="brand-badge">Demo</span>
            </Link>
            <button
              className="menu-btn"
              type="button"
              aria-controls="site-nav"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className="menu-bar" />
              <span className="menu-bar" />
              <span className="menu-bar" />
            </button>
            <nav
              id="site-nav"
              className={`site-nav ${menuOpen ? "open" : ""}`}
              aria-label="Main"
            >
              <NavLink to="/" end onClick={closeMenu}>
                Home
              </NavLink>
              <NavLink to="/products" onClick={closeMenu}>
                Products
              </NavLink>
              <NavLink to="/about" onClick={closeMenu}>
                About
              </NavLink>
            </nav>
          </div>
        </header>
        <div className="demo-strip">
          Demo store — no sign-in, no payments, nothing is ordered.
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
        <Footer />
      </Router>
    </div>
  );
}

export default App;
