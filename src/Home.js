import React, { useState } from "react";
import { Link } from "react-router-dom";
import products from "./productsdata";
import { imageFor } from "./productImages";
import { money, hasOffer, listPrice, offerPct, installment } from "./format";
import "./App.css";
import { useLang } from "./i18n";

const CATS = ["Processors", "Motherboard", "Graphic Card", "Ram", "Cases", "Monitors", "Fans and Coolers", "SSD"];

function Price({ product, t }) {
  return (
    <div className="p-price">
      {hasOffer(product) &&
        <span className="p-old"><bdi dir="ltr">{money(listPrice(product))}</bdi>{" "}{t.currency}</span>}
      <span className="p-now">{money(product.price)} <small>{t.currency}</small></span>
      <span className="p-inst">{t.orInst(money(installment(product)))}</span>
    </div>
  );
}

function Card({ product, t }) {
  return (
    <article className="g-card">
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
        <Price product={product} t={t} />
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
  );
}

function Home() {
  const { t } = useLang();
  const [waOpen, setWaOpen] = useState(false);
  const deals = products.filter(hasOffer).sort((a, b) => b.discount - a.discount).slice(0, 6);
  const featured = products.filter(p => p.Availability).slice(0, 12);
  const counts = {};
  products.forEach(p => { counts[p.category] = (counts[p.category] || 0) + 1; });
  counts["SSD"] = (counts["SSD"] || 0) + (counts["HDD"] || 0);

  return (
    <div className="store-home">
      <div className="container">
        <div className="promo-band">
          <span className="promo-tag">{t.promoTag}</span>
          <p>{t.promo(Math.round(Math.max(...products.map(p => p.discount || 0)) * 100))}</p>
          <Link to="/products">{t.promoCta}</Link>
        </div>

        <div className="home-cols">
          <aside className="side-panel">
            <h2 className="side-title">{t.sideCats}</h2>
            <ul className="side-cats">
              {CATS.map(key =>
                <li key={key}>
                  <Link to={`/products?cat=${encodeURIComponent(key)}`}>
                    {t.cats[key]}<span>{counts[key] || 0}</span>
                  </Link>
                </li>
              )}
            </ul>
            <h2 className="side-title">{t.sideHelp}</h2>
            <ul className="side-list">
              {t.sideHelpItems.map(line => <li key={line}>{line}</li>)}
            </ul>
            <button type="button" className="wa-btn" onClick={() => setWaOpen(!waOpen)}>
              {t.whatsapp}
            </button>
            {waOpen && <p className="wa-note">{t.waNote}</p>}
          </aside>

          <div className="home-main">
            <div className="block-head">
              <h2>{t.deals}</h2>
              <Link to="/products">{t.seeAll}</Link>
            </div>
            <div className="deal-row">
              {deals.map(p =>
                <Link to={`/products/${p.id}`} key={p.id} className="deal">
                  <img src={imageFor(p)} alt={p.category} loading="lazy" />
                  <div>
                    <span className="deal-off">-{offerPct(p)}%</span>
                    <p className="deal-title">{p.title}</p>
                    <span className="deal-price">{money(p.price)} {t.currency}</span>
                    <span className="deal-old"><bdi dir="ltr">{money(listPrice(p))}</bdi>{" "}{t.currency}</span>
                  </div>
                </Link>
              )}
            </div>

            <div className="block-head">
              <h2>{t.shopByCat}</h2>
            </div>
            <div className="cat-tiles">
              {CATS.map(key =>
                <Link key={key} to={`/products?cat=${encodeURIComponent(key)}`} className="cat-tile">
                  <strong>{t.cats[key]}</strong>
                  <span>{t.items(counts[key] || 0)}</span>
                </Link>
              )}
            </div>

            <div className="block-head">
              <h2>{t.inStock}</h2>
              <Link to="/products">{t.allN(products.length)}</Link>
            </div>
            <div className="grid-4">
              {featured.map(p => <Card key={p.id} product={p} t={t} />)}
            </div>
          </div>
        </div>

        <ul className="trust-row">
          {t.trust.map(([title, sub]) =>
            <li key={title}><strong>{title}</strong><span>{sub}</span></li>
          )}
        </ul>
      </div>
    </div>
  );
}

export default Home;
