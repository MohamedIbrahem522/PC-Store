import React, { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import products from "./productsdata";
import { imageFor } from "./productImages";
import { money, hasOffer, listPrice, offerPct, installment } from "./format";
import "./App.css";
import { useLang } from "./i18n";

const CATS = ["Processors", "Motherboard", "Graphic Card", "Ram", "Cases", "Monitors", "Fans and Coolers", "SSD & HDD"];

const matchesCat = (product, cat) => {
  if (!cat || cat === "all") return true;
  if (cat === "SSD & HDD") return product.category === "SSD" || product.category === "HDD";
  return product.category === cat;
};

function ProductList() {
  const { t } = useLang();
  const [params, setParams] = useSearchParams();
  const cat = params.get("cat") || "all";
  const q = params.get("q") || "";
  const [brands, setBrands] = useState([]);
  const [onlyStock, setOnlyStock] = useState(false);
  const [sort, setSort] = useState("featured");

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value || value === "all") next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const counts = useMemo(() => {
    const c = {};
    products.forEach(p => { c[p.category] = (c[p.category] || 0) + 1; });
    c["SSD & HDD"] = (c["SSD"] || 0) + (c["HDD"] || 0);
    return c;
  }, []);

  const brandCounts = useMemo(() => {
    const c = {};
    products.forEach(p => { c[p.Brand] = (c[p.Brand] || 0) + 1; });
    return Object.entries(c).sort((a, b) => b[1] - a[1]);
  }, []);

  const visible = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let list = products.filter(p => {
      if (!matchesCat(p, cat)) return false;
      if (onlyStock && !p.Availability) return false;
      if (brands.length && !brands.includes(p.Brand)) return false;
      if (needle &&
        !(p.title.toLowerCase().includes(needle) ||
          p.Brand.toLowerCase().includes(needle) ||
          p.category.toLowerCase().includes(needle))) return false;
      return true;
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "offers") list = [...list].sort((a, b) => (b.discount || 0) - (a.discount || 0));
    return list;
  }, [cat, q, brands, onlyStock, sort]);

  const toggleBrand = brand =>
    setBrands(current =>
      current.includes(brand) ? current.filter(b => b !== brand) : [...current, brand]
    );

  const Filters = () =>
    <div className="filter-body">
      <div className="filter-block">
        <h3>{t.searchLabel}</h3>
        <input
          type="search"
          className="filter-search"
          placeholder={t.searchHint}
          value={q}
          onChange={e => setParam("q", e.target.value)}
        />
      </div>
      <div className="filter-block">
        <h3>{t.categoryLabel}</h3>
        <ul className="filter-list">
          <li>
            <button type="button" className={cat === "all" ? "on" : ""} onClick={() => setParam("cat", "all")}>
              {t.allProductsTitle} <span>{products.length}</span>
            </button>
          </li>
          {CATS.map(key =>
            <li key={key}>
              <button type="button" className={cat === key ? "on" : ""} onClick={() => setParam("cat", key)}>
                {t.cats[key]} <span>{counts[key] || 0}</span>
              </button>
            </li>
          )}
        </ul>
      </div>
      <div className="filter-block">
        <h3>{t.brandLabel}</h3>
        <ul className="filter-list checks">
          {brandCounts.map(([brand, n]) =>
            <li key={brand}>
              <label>
                <input type="checkbox" checked={brands.includes(brand)} onChange={() => toggleBrand(brand)} />
                {brand} <span>{n}</span>
              </label>
            </li>
          )}
        </ul>
      </div>
      <div className="filter-block">
        <h3>{t.availLabel}</h3>
        <label className="filter-check">
          <input type="checkbox" checked={onlyStock} onChange={e => setOnlyStock(e.target.checked)} />
          {t.inStockOnly}
        </label>
      </div>
    </div>;

  return (
    <div className="container shop-page">
      <nav className="crumb-row" aria-label="Breadcrumb">
        <Link to="/">{t.home}</Link><span>/</span><span>{t.catalogue}</span>
      </nav>
      <div className="shop-head">
        <h1>{cat === "all" ? t.allProductsTitle : t.cats[cat] || cat}</h1>
        <p>{t.catSubtitle(products.length)}</p>
      </div>

      <details className="filters-mobile">
        <summary>{t.filters}</summary>
        <Filters />
      </details>

      <div className="shop-layout">
        <aside className="shop-side">
          <Filters />
        </aside>
        <div className="shop-main">
          <div className="shop-toolbar">
            <span className="shop-count">
              {t.results(visible.length)}
              {q ? t.forQuery(q) : ""}
            </span>
            <label className="sort-box">
              {t.sort}
              <select value={sort} onChange={e => setSort(e.target.value)}>
                <option value="featured">{t.sortOptions[0]}</option>
                <option value="price-asc">{t.sortOptions[1]}</option>
                <option value="price-desc">{t.sortOptions[2]}</option>
                <option value="offers">{t.sortOptions[3]}</option>
              </select>
            </label>
          </div>

          <div className="grid-4">
            {visible.map(product =>
              <article className="g-card" key={product.id}>
                <Link to={`/products/${product.id}`} className="g-media">
                  <img src={imageFor(product)} alt={product.category} loading="lazy" />
                  {hasOffer(product) && <span className="g-badge">-{offerPct(product)}%</span>}
                  {!product.Availability && <span className="g-oos">{t.outOfStock}</span>}
                </Link>
                <div className="g-body">
                  {!(product.Brand && product.title && product.title.toLowerCase().startsWith(product.Brand.toLowerCase())) && (
                    <span className="g-brand">{product.Brand}</span>
                  )}
                  <h3 className="g-title">
                    <Link to={`/products/${product.id}`}>{product.title}</Link>
                  </h3>
                  <div className="p-price">
                    {hasOffer(product) && <span className="p-old"><bdi dir="ltr">{money(listPrice(product))}</bdi>{" "}{t.currency}</span>}
                    <span className="p-now">{money(product.price)} <small>{t.currency}</small></span>
                    <span className="p-inst">{t.orInst(money(installment(product)))}</span>
                  </div>
                  <div className="g-actions">
                    {product.Availability
                      ? <Link to={`/products/${product.id}`} className="g-cart">{t.addToCart}</Link>
                      : <span className="g-cart off">{t.outOfStock}</span>}
                    <span className={`g-stock ${product.Availability ? "in" : "out"}`}>
                      {product.Availability ? t.stockN(product.stock) : t.stockLeft}
                    </span>
                  </div>
                </div>
              </article>
            )}
          </div>
          {visible.length === 0 &&
            <p className="empty-note">{t.empty}</p>}
        </div>
      </div>
    </div>
  );
}

export default ProductList;
