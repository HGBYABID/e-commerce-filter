import React from "react";
import "./Slidebar.css";
import Catagory from "./Catagory/Catagory.jsx";
import Colors from "./Colors/Color.jsx";
import Price from "./Price/Price.jsx";

const Slidebar = ({ onCategoryChange, onColorChange, onPriceChange }) => {
  return (
    <div className="Slidebar">
      <Catagory onCategoryChange={onCategoryChange} />
      <Colors onColorChange={onColorChange} />
      <Price onPriceChange={onPriceChange} />
    </div>
  );
};

export default Slidebar;
