import Navigation from "./Navigations/Nav";
import Products from "./Products/Products";
import Rcomended from "./Recomended/Recomended";
import Slidebar from "./Slidebars/Slidebar"; // Import your sidebar

function App() {
  return (
    <>
      <Navigation />
      <Rcomended /> {/* Sticky sub-navbar */}
      {/* Layout wrapper for Sidebar + Products */}
      <div className="main-layout">
        <Slidebar /> {/* Sticky left sidebar */}
        <Products /> {/* Product Grid */}
      </div>
    </>
  );
}

export default App;
