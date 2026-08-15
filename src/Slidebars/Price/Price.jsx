import "./Price.css";
import Input from "../../components/Input.jsx";

const Price = ({ onPriceChange }) => {
  return (
    <div>
      <h2 className="sidebar-title">Price</h2>
      <label className="sidebar-label-container">
        <input onChange={onPriceChange} type="radio" value="" name="price" />
        <span className="checkmark"></span>All
      </label>
      <Input
        handleChange={onPriceChange}
        value={0}
        title="Under $50"
        name="price"
      />
      <Input
        handleChange={onPriceChange}
        value={50}
        title="$50 - $100"
        name="price"
      />
      <Input
        handleChange={onPriceChange}
        value={100}
        title="$100 - $150"
        name="price"
      />
      <Input
        handleChange={onPriceChange}
        value={150}
        title="$150 - $200"
        name="price"
      />
      <Input
        handleChange={onPriceChange}
        value={200}
        title="$200 - $250"
        name="price"
      />
      <Input
        handleChange={onPriceChange}
        value={250}
        title="$250 - $300"
        name="price"
      />
      <Input
        handleChange={onPriceChange}
        value={300}
        title="Over $300"
        name="price"
      />
    </div>
  );
};

export default Price;
