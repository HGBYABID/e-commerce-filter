import React from "react";
import Catagory from "./Catagory/Catagory.jsx";
import Colors from "./Colors/Color.jsx";
import Price from "./Price/Price.jsx";
import "./Slidebar.css"; // Optional if you have extra styles

const Slidebar = () => {
  return (
    <div className="Slidebar">
      <Catagory />
      <Colors />
      <Price />
    </div>
  );
};

export default Slidebar;
