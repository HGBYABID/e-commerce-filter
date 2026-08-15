import React, { useState } from "react";
import "./Recomended.css";

const Recomended = ({ onCompanyFilter, activeCompany }) => {
  const [activeBtn, setActiveBtn] = useState(activeCompany || "All");

  const handleCompanyClick = (company) => {
    setActiveBtn(company);
    if (onCompanyFilter) {
      onCompanyFilter(company);
    }
  };

  return (
    <div className="Rcomended">
      <h2>Recommended</h2>
      <div className="filter-container">
        <button
          className={`filter-btn ${activeBtn === "All" ? "active" : ""}`}
          onClick={() => handleCompanyClick("All")}
        >
          All
        </button>
        <button
          className={`filter-btn ${activeBtn === "Nike" ? "active" : ""}`}
          onClick={() => handleCompanyClick("Nike")}
        >
          Nike
        </button>
        <button
          className={`filter-btn ${activeBtn === "Adidas" ? "active" : ""}`}
          onClick={() => handleCompanyClick("Adidas")}
        >
          Adidas
        </button>
        <button
          className={`filter-btn ${activeBtn === "Puma" ? "active" : ""}`}
          onClick={() => handleCompanyClick("Puma")}
        >
          Puma
        </button>
        <button
          className={`filter-btn ${activeBtn === "Vans" ? "active" : ""}`}
          onClick={() => handleCompanyClick("Vans")}
        >
          Vans
        </button>
      </div>
    </div>
  );
};

export default Recomended;
