import React from "react";
import { useParams, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { imageFor } from "./productImages";
import { money, hasOffer, listPrice, offerPct, installment } from "./format";
import "./App.css";
import { useLang } from "./i18n";

function ProductDetails({ products }) {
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
    <div className="detail-wrap">
      <div className="container">
        <nav className="breadcrumb-row" aria-label="Breadcrumb">
          <Link to="/">{t.home}</Link>
          <span>/</span>
          <Link to="/products">{t.catalogue}</Link>
          <span>/</span>
          <span>{product.category}</span>
        </nav>

        <div className="row g-4 g-lg-5 align-items-start">
          <div className="col-lg-6">
            <div className="detail-media">
              <img src={imageFor(product)} alt={product.category} />
            </div>
          </div>
          <div className="col-lg-6">
            <p className="product-meta">
              {product.Brand} · {product.category}
            </p>
            <h1 className="detail-title">
              {product.title}
            </h1>
            <div className="price-row">
              <span className="price-lg">
                {money(product.price)} <small>{t.currency}</small>
              </span>
              {hasOffer(product) &&
                <React.Fragment>
                  <span className="price-old"><bdi dir="ltr">{money(listPrice(product))}</bdi>{" "}{t.currency}</span>
                  <span className="tag tag-save">{t.save(offerPct(product))}</span>
                </React.Fragment>}
              <span
                className={`tag ${product.Availability
                  ? "tag-stock"
                  : "tag-outline"}`}
              >
                {product.Availability ? t.available : t.outOfStock}
              </span>
            </div>
            <p className="inst-note">
              {t.instLong(money(installment(product)))}
            </p>
            <dl className="spec-list">
              <div className="spec-row">
                <dt>{t.specs[0]}</dt>
                <dd>
                  {product.Brand}
                </dd>
              </div>
              <div className="spec-row">
                <dt>{t.specs[1]}</dt>
                <dd>
                  {product.category}
                </dd>
              </div>
              <div className="spec-row">
                <dt>{t.specs[2]}</dt>
                <dd>{product.Availability ? t.stockCount(product.stock) : t.noStock}</dd>
              </div>
              <div className="spec-row">
                <dt>{t.specs[3]}</dt>
                <dd>PCS-{String(product.id).padStart(3, "0")}</dd>
              </div>
              <div className="spec-row">
                <dt>{t.specs[4]}</dt>
                <dd>
                  {product.Availability ? t.available : t.outOfStock}
                </dd>
              </div>
            </dl>
            <div className="detail-actions">
              <Link
                to={`/product/${product.id}/price`}
                className="btn btn-accent btn-lg"
              >
                <FontAwesomeIcon icon={faShoppingCart} className="me-2" />
                {t.addToCart}
              </Link>
              <Link to="/products" className="btn btn-ghost btn-lg">
                {t.backToCat}
              </Link>
            </div>
            <p className="demo-note">
              {t.detailNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
