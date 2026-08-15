import "./Price.css";
import Input from "../../components/Input.jsx";
const Price = ({ handleChange }) => {
  return (
    <>
      <div>
        <h2 className="sidebar-title">Price</h2>

        <label className="sidebar-label-container">
          <input onChange={handleChange} type="radio" value="" name="test2" />
          <span className="checkmark"></span>All
        </label>

        <Input
          handleChange={handleChange}
          value={0}
          title="Under $50"
          name="test2"
        />

        <Input
          handleChange={handleChange}
          value={50}
          title="$50 - $100"
          name="test2"
        />

        <Input
          handleChange={handleChange}
          value={100}
          title="$100 - $150"
          name="test2"
        />

        <Input
          handleChange={handleChange}
          value={150}
          title="$150 - $200"
          name="test2"
        />

        <Input
          handleChange={handleChange}
          value={200}
          title="$200 - $250"
          name="test2"
        />

        <Input
          handleChange={handleChange}
          value={250}
          title="$250 - $300"
          name="test2"
        />

        <Input
          handleChange={handleChange}
          value={300}
          title="Over $300"
          name="test2"
        />
      </div>
    </>
  );
};

export default Price;
