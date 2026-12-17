import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Link,
  useLocation,
  useNavigate
} from "react-router-dom";
import ProductList from "./Products";
import ProductDetails from "./ProductDetails";
import Home from "./Home";
import products from "./productsdata";
import ProductCart from "./ProductCart";
import About from "./About";
import { LangProvider, useLang } from "./i18n";

const CAT_KEYS = [
  "Processors", "Motherboard", "Graphic Card", "Ram",
  "Cases", "Monitors", "Fans and Coolers", "SSD & HDD"
];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="lang-switch" role="group" aria-label="Language">
      <button type="button" className={lang === "ar" ? "on" : ""} onClick={() => setLang("ar")}>AR</button>
      <button type="button" className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>EN</button>
    </div>
  );
}

function DemoNotice() {
  const { t } = useLang();
  return (
    <div className="container">
      <div className="about-wrap">
        <span className="eyebrow">{t.demoTag}</span>
        <h1>{t.demoHeading}</h1>
        <p>{t.demoBody}</p>
        <Link to="/products" className="btn btn-accent btn-lg mt-2">{t.demoBrowse}</Link>
      </div>
    </div>
  );
}

function Header({ cartNotice, setCartNotice }) {
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const [term, setTerm] = useState("");
  const [cat, setCat] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);

  const submit = e => {
    e.preventDefault();
    const next = new URLSearchParams();
    if (term.trim()) next.set("q", term.trim());
    if (cat !== "all") next.set("cat", cat);
    navigate(`/products${next.toString() ? `?${next}` : ""}`);
    setMenuOpen(false);
  };

  return (
    <React.Fragment>
      <div className="util-bar">
        <div className="container util-inner">
          <span>{t.util[0]}</span>
          <span className="util-mid">{t.util[1]}</span>
          <span className="util-right">{t.util[2]}</span>
          <LangSwitch />
        </div>
      </div>

      <div className="store-header">
        <div className="container store-header-inner">
          <Link className="store-brand" to="/" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark">PC</span>
            <span className="brand-word">Store<small>{t.tagline}</small></span>
          </Link>

          <form className="store-search" onSubmit={submit} role="search">
            <select value={cat} onChange={e => setCat(e.target.value)} aria-label={t.categoryLabel}>
              <option value="all">{t.allCats}</option>
              {CAT_KEYS.map(key => <option key={key} value={key}>{t.cats[key]}</option>)}
            </select>
            <input
              type="search"
              placeholder={t.searchPlaceholder}
              value={term}
              onChange={e => setTerm(e.target.value)}
              aria-label={t.searchPlaceholder}
            />
            <button type="submit">{t.searchBtn}</button>
          </form>

          <div className="header-actions">
            <button type="button" className="cart-btn" onClick={() => setCartNotice(!cartNotice)}>
              <span className="cart-label">{t.cart}</span>
              <span className="cart-note">{t.demo}</span>
            </button>
            <button
              type="button"
              className="menu-btn"
              aria-label={t.menu}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className="menu-bar" />
              <span className="menu-bar" />
              <span className="menu-bar" />
            </button>
          </div>
        </div>
        {cartNotice && <div className="container cart-notice">{t.cartNotice}</div>}
      </div>

      <nav className={`cat-bar ${menuOpen ? "open" : ""}`} aria-label={t.categoryLabel}>
        <div className="container cat-inner">
          {CAT_KEYS.map(key =>
            <Link key={key} to={`/products?cat=${encodeURIComponent(key)}`} onClick={() => setMenuOpen(false)}>
              {t.cats[key]}
            </Link>
          )}
          <Link className="cat-all" to="/products" onClick={() => setMenuOpen(false)}>
            {t.allProductsNav}
          </Link>
        </div>
      </nav>
      <span className="lang-state" data-lang={lang} hidden />
    </React.Fragment>
  );
}

function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  return (
    <footer className="store-footer">
      <div className="container footer-grid">
        <div>
          <span className="f-brand">PC Store</span>
          <p>{t.footAbout(products.length)}</p>
          <p className="f-demo">{t.footDemo}</p>
        </div>
        <div>
          <h4>{t.footCols[0]}</h4>
          <ul>
            {t.footShop.map((label, i) =>
              <li key={label}>
                <Link to={`/products?cat=${encodeURIComponent(CAT_KEYS[[0, 1, 2, 3, 7][i]])}`}>{label}</Link>
              </li>
            )}
          </ul>
        </div>
        <div>
          <h4>{t.footCols[1]}</h4>
          <ul>
            <li><Link to="/about">{t.footHelp[0]}</Link></li>
            <li><Link to="/products">{t.footHelp[1]}</Link></li>
            <li><span>{t.footHelp[2]}</span></li>
            <li><span>{t.footHelp[3]}</span></li>
          </ul>
        </div>
        <div>
          <h4>{t.footCols[2]}</h4>
          <ul>{t.footContact.map(line => <li key={line}><span>{line}</span></li>)}</ul>
        </div>
      </div>
      <div className="container footer-base">
        <span>{t.footCopy(year)}</span>
        <span className="credit-line">
          {t.credit}{" "}
          <a
            href="https://my-portfolio-gamma-five-35.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.creditName}
          </a>
        </span>
        <span>{t.footLegal}</span>
      </div>
    </footer>
  );
}

function Shell() {
  const [cartNotice, setCartNotice] = useState(false);
  return (
    <div className="App">
      <ScrollToTop />
      <Header cartNotice={cartNotice} setCartNotice={setCartNotice} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<ProductList products={products} />} />
          <Route path="/products/:id" element={<ProductDetails products={products} />} />
          <Route path="/login" element={<DemoNotice />} />
          <Route path="/register" element={<DemoNotice />} />
          <Route path="/product/:id/price" element={<ProductCart products={products} />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <LangProvider>
        <Shell />
      </LangProvider>
    </Router>
  );
}
