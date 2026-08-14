import React from "react";
import { AiFillStar } from "react-icons/ai";
import data from "../db/data"; // Adjust the import path as needed
import "./Products.css";

const Products = () => {
  return (
    <div className="card_grid">
      {data.map((product, index) => (
        <section className="card" key={index}>
          <img src={product.img} alt={product.title} />
          <div className="details">
            <h3 className="product-title">{product.title}</h3>
            <p className="company">{product.company}</p>
            <div className="review">
              {product.star}
              {product.star}
              {product.star}
              {product.star}
              {product.star}
              <span className="reviews-count">{product.reviews}</span>
            </div>
            <div className="price">
              <span className="prev-price">{product.prevPrice}</span>
              <span className="new-price">${product.newPrice}</span>
            </div>
            <div className="product-info">
              <span className="category">{product.category}</span>
              <span className="color">{product.color}</span>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
};

export default Products;
