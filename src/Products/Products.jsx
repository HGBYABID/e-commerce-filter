import React from "react";
import "./Products.css";

const Products = ({ products }) => {
  return (
    <div className="card_grid">
      {products.length === 0 ? (
        <p
          style={{ gridColumn: "1 / -1", textAlign: "center", padding: "40px" }}
        >
          No products found matching your filters.
        </p>
      ) : (
        products.map((product, index) => (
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
        ))
      )}
    </div>
  );
};

export default Products;
