import React from "react";
import "./Recomended.css"; // <--- IMPORT THIS

const Recomended = () => {
  return (
    <div className="Rcomended">
      <h2>Recommended</h2>
      <div className="filter-container">
        <button className="filter-btn active">All</button>
        <button className="filter-btn">Nike</button>
        <button className="filter-btn">Adidas</button>
        <button className="filter-btn">Puma</button>
        <button className="filter-btn">Vans</button>
      </div>
    </div>
  );
};

export default Recomended;
