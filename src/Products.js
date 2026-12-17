import React, { useState } from "react";
import { Link } from "react-router-dom";
import products from "./productsdata";
import { imageFor } from "./productImages";
import "./App.css";

function ProductList() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    "Processors",
    "Motherboard",
    "Graphic Card",
    "Cases",
    "Ram",
    "Monitors",
    "Fans and Coolers",
    "SSD & HDD"
  ];

  const visible = products.filter(product => {
    if (selectedCategory === "all") return true;
    if (selectedCategory === "SSD & HDD") {
      return product.category === "SSD" || product.category === "HDD";
    }
    return product.category === selectedCategory;
  });

  return (
    <div className="container">
      <header className="page-head">
        <h1>Catalogue</h1>
        <p>
          {products.length} parts across 8 categories. Prices in EGP, demo only.
        </p>
      </header>

      <div className="filters">
        <button
          type="button"
          className={`chip ${selectedCategory === "all" ? "active" : ""}`}
          onClick={() => setSelectedCategory("all")}
        >
          All products
        </button>
        {categories.map(category =>
          <button
            key={category}
            type="button"
            className={`chip ${selectedCategory === category ? "active" : ""}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        )}
      </div>

      <p className="result-count">
        Showing {visible.length} {visible.length === 1 ? "product" : "products"}
      </p>

      <div className="row g-4">
        {visible.map(product =>
          <div
            key={product.id}
            className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex"
          >
            <article className="product-card">
              <Link
                to={`/products/${product.id}`}
                className="product-media"
                aria-label={product.title}
              >
                <img
                  src={imageFor(product)}
                  alt={`${product.category} photo`}
                  loading="lazy"
                />
                {!product.Availability &&
                  <span className="tag tag-out">Out of stock</span>}
              </Link>
              <div className="product-body">
                <p className="product-meta">
                  {product.Brand} · {product.category}
                </p>
                <h3 className="product-title">
                  <Link to={`/products/${product.id}`}>
                    {product.title}
                  </Link>
                </h3>
                <div className="product-foot">
                  <span className="price">
                    {product.price} <small>EGP</small>
                  </span>
                  <Link
                    to={`/products/${product.id}`}
                    className="btn btn-accent btn-sm"
                  >
                    View
                  </Link>
                </div>
              </div>
            </article>
          </div>
        )}
      </div>
      <div className="pb-5" />
    </div>
  );
}

export default ProductList;
