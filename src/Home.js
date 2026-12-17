import React from "react";
import { Link } from "react-router-dom";
import products from "./productsdata";
import { imageFor } from "./productImages";
import "./App.css";

function Home() {
  const featured = products[0];
  const categories = new Set(products.map(p => p.category));

  return (
    <section className="hero">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <span className="eyebrow">Demo storefront</span>
            <h1 className="hero-title">
              PC parts and builds, without the guesswork.
            </h1>
            <p className="hero-sub">
              A React storefront demo with {products.length} parts across{" "}
              {categories.size} categories, real prices in EGP and a product
              page for every item. No sign-in, no payments, nothing is ordered.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-accent btn-lg">
                Browse products
              </Link>
              <Link to="/about" className="btn btn-ghost btn-lg">
                About this demo
              </Link>
            </div>
            <dl className="hero-stats">
              <div>
                <dd>{products.length}</dd>
                <dt>products listed</dt>
              </div>
              <div>
                <dd>{categories.size}</dd>
                <dt>categories</dt>
              </div>
              <div>
                <dd>0</dd>
                <dt>payments taken</dt>
              </div>
            </dl>
          </div>
          <div className="col-lg-6">
            <div className="hero-visual">
              <img
                src={imageFor(featured)}
                alt={`${featured.category} photo`}
              />
              <div className="hero-chip">
                <strong>{featured.title}</strong>
                <span>
                  {featured.price} EGP · {featured.category}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
