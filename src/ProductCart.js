import React from "react";
import { useParams, Link } from "react-router-dom";
import { imageFor } from "./productImages";
import "./App.css";

function ProductCart({ products }) {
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
    <div className="cart-wrap">
      <div className="container">
        <nav className="breadcrumb-row" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/products">Catalogue</Link>
          <span>/</span>
          <span>Cart</span>
        </nav>
        <h1 className="page-title">Your cart</h1>
        <p className="demo-note mb-4">
          Demo cart: nothing is ordered and no payment is taken.
        </p>

        <div className="cart-grid">
          <div className="cart-line">
            <img src={imageFor(product)} alt={`${product.category} photo`} />
            <div>
              <p className="product-meta">
                {product.Brand} · {product.category}
              </p>
              <h3 className="product-title mb-1">
                {product.title}
              </h3>
              <p className="price">
                {product.price} <small>EGP</small>
              </p>
            </div>
          </div>

          <aside className="summary-card">
            <h2 className="summary-title">Order summary</h2>
            <div className="summary-row">
              <span>Items</span>
              <span>1</span>
            </div>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>
                {product.price} EGP
              </span>
            </div>
            <div className="summary-row">
              <span>Delivery</span>
              <span>Not available in demo</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>
                {product.price} EGP
              </span>
            </div>
            <Link to="/products" className="btn btn-accent btn-lg w-100 mt-3">
              Keep browsing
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
