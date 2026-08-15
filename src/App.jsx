import { useState } from "react";
import Navigation from "./Navigations/Nav";
import Products from "./Products/Products";
import Rcomended from "./Recomended/Recomended";
import Slidebar from "./Slidebars/Slidebar";
import data from "./db/data";

function App() {
  const [filters, setFilters] = useState({
    category: "",
    color: "",
    price: "",
    company: "",
    search: "",
  });

  const handleFilterChange = (e, filterType) => {
    const value = e.target.value;
    setFilters((prev) => ({
      ...prev,
      [filterType]: value,
    }));
  };

  const handleCompanyFilter = (company) => {
    setFilters((prev) => ({
      ...prev,
      company: company,
    }));
  };

  const handleSearch = (searchTerm) => {
    setFilters((prev) => ({
      ...prev,
      search: searchTerm,
    }));
  };

  const filteredProducts = data.filter((product) => {
    if (filters.category && !product.category.includes(filters.category)) {
      return false;
    }

    if (filters.color && product.color !== filters.color) {
      return false;
    }

    if (filters.price) {
      const numericPrice = parseFloat(product.newPrice);
      const priceValue = parseInt(filters.price);

      if (priceValue === 0 && numericPrice >= 50) return false;
      if (priceValue === 50 && (numericPrice < 50 || numericPrice >= 100))
        return false;
      if (priceValue === 100 && (numericPrice < 100 || numericPrice >= 150))
        return false;
      if (priceValue === 150 && (numericPrice < 150 || numericPrice >= 200))
        return false;
      if (priceValue === 200 && (numericPrice < 200 || numericPrice >= 250))
        return false;
      if (priceValue === 250 && (numericPrice < 250 || numericPrice >= 300))
        return false;
      if (priceValue === 300 && numericPrice < 300) return false;
    }

    if (filters.company && filters.company !== "All") {
      if (
        !product.company.toLowerCase().includes(filters.company.toLowerCase())
      ) {
        return false;
      }
    }

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      const titleMatch = product.title.toLowerCase().includes(searchTerm);
      const companyMatch = product.company.toLowerCase().includes(searchTerm);
      const categoryMatch = product.category.toLowerCase().includes(searchTerm);
      if (!titleMatch && !companyMatch && !categoryMatch) {
        return false;
      }
    }

    return true;
  });

  return (
    <>
      <Navigation onSearch={handleSearch} />
      <Rcomended
        onCompanyFilter={handleCompanyFilter}
        activeCompany={filters.company}
      />
      <div className="main-layout">
        <Slidebar
          onCategoryChange={(e) => handleFilterChange(e, "category")}
          onColorChange={(e) => handleFilterChange(e, "color")}
          onPriceChange={(e) => handleFilterChange(e, "price")}
        />
        <Products products={filteredProducts} />
      </div>
    </>
  );
}

export default App;
