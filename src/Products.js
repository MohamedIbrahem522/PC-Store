import React, { useState } from "react";
import products from "./productsdata";
import { placeholderFor } from "./placeholder";
import "./App.css";

function ProductList() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const handleCategoryChange = category => {
    setSelectedCategory(category);
  };

  const categories = ["Processors", "Motherboard", "Graphic Card", "Cases"];

  return (
    <div className="page">
      <div className="container mt-5 mb-3 text-center">
        <h1 className="adr">Products</h1>
        <div className="category-buttons m-3">
          <button
            className={`btn categ m-2 ${selectedCategory === "all"
              ? "active"
              : ""}`}
            onClick={() => handleCategoryChange("all")}
          >
            All Products
          </button>
          {categories.map((category, index) =>
            <button
              key={index}
              className={`btn categ m-2 ${selectedCategory === category
                ? "active"
                : ""}`}
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </button>
          )}
          <button
            className={`btn categ m-2 ${selectedCategory === "SSD & HDD"
              ? "active"
              : ""}`}
            onClick={() => handleCategoryChange("SSD & HDD")}
          >
            SSD & HDD
          </button>
        </div>

        <div className="row">
          {products
            .filter(product => {
              if (selectedCategory === "all") {
                return true;
              } else if (selectedCategory === "SSD & HDD") {
                return product.category === "SSD" || product.category === "HDD";
              } else {
                return product.category === selectedCategory;
              }
            })
            .map(product =>
              <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3 mb-3 d-flex">
                <div className="card w-100">
                  <img
                    src={placeholderFor(product.category)}
                    className="card-img-top"
                    alt={`${product.category} placeholder artwork`}
                  />
                  <div className="card-body pro">
                    <h5 className="card-title">
                      {product.title}
                    </h5>
                    <h5 className="card-text">
                      Price: {product.price} EGP
                    </h5>
                    <a
                      href={`/products/${product.id}`}
                      className="btn btn-primary"
                    >
                      View Details
                    </a>
                  </div>
                </div>
              </div>
            )}
        </div>
      </div>
    </div>
  );
}

export default ProductList;
