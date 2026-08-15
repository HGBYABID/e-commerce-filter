import "./Catagory.css";
import Input from "../../components/Input.jsx";

function Category({ handleChange }) {
  return (
    <div>
      <h2 className="sidebar-title">Category</h2>

      <div>
        <label className="sidebar-label-container">
          <input onChange={handleChange} type="radio" value="" name="test" />
          <span className="checkmark"></span>All
        </label>
        <Input
          handleChange={handleChange}
          value="sneakers"
          title="Sneakers"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="flats"
          title="Flats"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="sandals"
          title="Sandals"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="heels"
          title="Heels"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="golf shoe"
          title="Golf Shoe"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="trainers"
          title="Trainers"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="pumps"
          title="Pumps"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="loafers"
          title="Loafers"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="stilettos"
          title="Stilettos"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="running shoe"
          title="Running Shoe"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="skate"
          title="Skate"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="court shoes"
          title="Court Shoes"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="bridal"
          title="Bridal"
          name="test"
        />
      </div>
    </div>
  );
}

export default Category;
