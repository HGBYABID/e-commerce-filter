import "./Nav.css";
import logo from "../assets/Rmg_bazar_logo_without_text.svg";
import { IoCart } from "react-icons/io5";
import { CiSearch, CiUser } from "react-icons/ci";
import { useState } from "react";

const Nav = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (onSearch) {
      onSearch(value);
    }
  };

  return (
    <nav className="main_nav">
      <div className="container_1">
        <img src={logo} id="logo" alt="logo" />
        <h1 id="RMG_h1">
          RMG <span id="Bazar">Bazar</span>
        </h1>
      </div>
      <div className="container_2">
        <input
          className="search-input"
          type="text"
          placeholder="Search items..."
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <button className="search-submit">
          <CiSearch />
        </button>
      </div>
      <div className="container_3">
        <button id="btn_cart">
          <a href="">
            <IoCart id="cart" />
          </a>
        </button>
        <button id="btn_user_div">
          <a href="">
            <div id="user_div">
              <h2 id="user_name">Ghust</h2>
              <CiUser id="user" />
            </div>
          </a>
        </button>
      </div>
    </nav>
  );
};

export default Nav;
