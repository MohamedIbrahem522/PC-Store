import React from "react";
import { useParams, Link } from "react-router-dom";
import { imageFor } from "./productImages";
import { useLang } from "./i18n";
import { money } from "./format";
import "./App.css";

function ProductCart({ products }) {
  const { t } = useLang();
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id, 10));

  if (!product) {
    return (
      <div className="container">
        <div className="about-wrap">
          <h1>{t.notFound}</h1>
          <p>{t.notFoundBody}</p>
          <Link to="/products" className="btn btn-accent btn-lg mt-2">
            {t.backToCat}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-wrap">
      <div className="container">
        <nav className="breadcrumb-row" aria-label="Breadcrumb">
          <Link to="/">{t.home}</Link>
          <span>/</span>
          <Link to="/products">{t.catalogue}</Link>
          <span>/</span>
          <span>{t.cart}</span>
        </nav>
        <h1 className="page-title">{t.cartTitle}</h1>
        <p className="demo-note mb-4">
          {t.cartDemo}
        </p>

        <div className="cart-grid">
          <div className="cart-line">
            <img src={imageFor(product)} alt={product.category} />
            <div>
              <p className="product-meta">
                {product.Brand} · {product.category}
              </p>
              <h3 className="product-title mb-1">
                {product.title}
              </h3>
              <p className="price">
                {money(product.price)} <small>{t.currency}</small>
              </p>
            </div>
          </div>

          <aside className="summary-card">
            <h2 className="summary-title">{t.summary}</h2>
            <div className="summary-row">
              <span>{t.summaryRows[0]}</span>
              <span>1</span>
            </div>
            <div className="summary-row">
              <span>{t.summaryRows[1]}</span>
              <span>
                {money(product.price)} {t.currency}
              </span>
            </div>
            <div className="summary-row">
              <span>{t.summaryRows[2]}</span>
              <span>{t.deliveryNa}</span>
            </div>
            <div className="summary-row total">
              <span>{t.summaryRows[3]}</span>
              <span>
                {money(product.price)} {t.currency}
              </span>
            </div>
            <Link to="/products" className="btn btn-accent btn-lg w-100 mt-3">
              {t.keepShopping}
            </Link>
            <p className="demo-note mt-3">
              Checkout is switched off in this public demo.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default ProductCart;
