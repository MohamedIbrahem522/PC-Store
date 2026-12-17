import React from "react";
import { useParams, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { imageFor } from "./productImages";
import "./App.css";

function ProductDetails({ products }) {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id, 10));

  if (!product) {
    return (
      <div className="container">
        <div className="about-wrap">
          <h1>Product not found</h1>
          <p>That product is not in the demo catalogue.</p>
          <Link to="/products" className="btn btn-accent btn-lg mt-2">
            Back to the catalogue
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="detail-wrap">
      <div className="container">
        <nav className="breadcrumb-row" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/products">Catalogue</Link>
          <span>/</span>
          <span>{product.category}</span>
        </nav>

        <div className="row g-4 g-lg-5 align-items-start">
          <div className="col-lg-6">
            <div className="detail-media">
              <img src={imageFor(product)} alt={`${product.category} photo`} />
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
                {product.price} EGP
              </span>
              <span
                className={`tag ${product.Availability
                  ? "tag-stock"
                  : "tag-outline"}`}
              >
                {product.Availability ? "In stock" : "Out of stock"}
              </span>
            </div>
            <dl className="spec-list">
              <div className="spec-row">
                <dt>Brand</dt>
                <dd>
                  {product.Brand}
                </dd>
              </div>
              <div className="spec-row">
                <dt>Category</dt>
                <dd>
                  {product.category}
                </dd>
              </div>
              <div className="spec-row">
                <dt>Availability</dt>
                <dd>
                  {product.Availability ? "In stock" : "Out of stock"}
                </dd>
              </div>
            </dl>
            <div className="detail-actions">
              <Link
                to={`/product/${product.id}/price`}
                className="btn btn-accent btn-lg"
              >
                <FontAwesomeIcon icon={faShoppingCart} className="me-2" />
                Add to cart
              </Link>
              <Link to="/products" className="btn btn-ghost btn-lg">
                Back to catalogue
              </Link>
            </div>
            <p className="demo-note">
              Demo: nothing is ordered and no payment is taken. The photo is a
              licensed stock image of this kind of part, not the exact model.
            </p>
            <p className="rating-note">
              {[1, 2, 3, 4, 5].map(i =>
                <FontAwesomeIcon key={i} icon={faStar} />
              )}
              <span>Sample rating</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
