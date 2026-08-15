import "./Catagory.css";
import Input from "../../components/Input.jsx";

function Category({ onCategoryChange }) {
  return (
    <div>
      <h2 className="sidebar-title">Category</h2>
      <div>
        <label className="sidebar-label-container">
          <input
            onChange={onCategoryChange}
            type="radio"
            value=""
            name="category"
          />
          <span className="checkmark"></span>All
        </label>
        <Input
          handleChange={onCategoryChange}
          value="sneakers"
          title="Sneakers"
          name="category"
        />
        <Input
          handleChange={onCategoryChange}
          value="flats"
          title="Flats"
          name="category"
        />
        <Input
          handleChange={onCategoryChange}
          value="sandals"
          title="Sandals"
          name="category"
        />
        <Input
          handleChange={onCategoryChange}
          value="heels"
          title="Heels"
          name="category"
        />
        <Input
          handleChange={onCategoryChange}
          value="golf shoe"
          title="Golf Shoe"
          name="category"
        />
        <Input
          handleChange={onCategoryChange}
          value="trainers"
          title="Trainers"
          name="category"
        />
        <Input
          handleChange={onCategoryChange}
          value="pumps"
          title="Pumps"
          name="category"
        />
        <Input
          handleChange={onCategoryChange}
          value="loafers"
          title="Loafers"
          name="category"
        />
        <Input
          handleChange={onCategoryChange}
          value="stilettos"
          title="Stilettos"
          name="category"
        />
        <Input
          handleChange={onCategoryChange}
          value="running shoe"
          title="Running Shoe"
          name="category"
        />
        <Input
          handleChange={onCategoryChange}
          value="skate"
          title="Skate"
          name="category"
        />
        <Input
          handleChange={onCategoryChange}
          value="court shoes"
          title="Court Shoes"
          name="category"
        />
        <Input
          handleChange={onCategoryChange}
          value="bridal"
          title="Bridal"
          name="category"
        />
      </div>
    </div>
  );
}

export default Category;
