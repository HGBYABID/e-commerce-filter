import "./Color.css";
import Input from "../../components/Input";

const Colors = ({ handleChange }) => {
  return (
    <>
      <div>
        <h2 className="sidebar-title color-title">Colors</h2>
        <label className="sidebar-label-container">
          <input onChange={handleChange} type="radio" value="" name="test1" />
          <span className="checkmark all"></span>
          All
        </label>

        <Input
          handleChange={handleChange}
          value="black"
          title="Black"
          name="test1"
          color="black"
        />

        <Input
          handleChange={handleChange}
          value="blue"
          title="Blue"
          name="test1"
          color="blue"
        />

        <Input
          handleChange={handleChange}
          value="red"
          title="Red"
          name="test1"
          color="red"
        />

        <Input
          handleChange={handleChange}
          value="green"
          title="Green"
          name="test1"
          color="green"
        />

        <Input
          handleChange={handleChange}
          value="yellow"
          title="Yellow"
          name="test1"
          color="yellow"
        />

        <Input
          handleChange={handleChange}
          value="purple"
          title="Purple"
          name="test1"
          color="purple"
        />

        <Input
          handleChange={handleChange}
          value="orange"
          title="Orange"
          name="test1"
          color="orange"
        />

        <Input
          handleChange={handleChange}
          value="gray"
          title="Gray"
          name="test1"
          color="gray"
        />

        <Input
          handleChange={handleChange}
          value="white"
          title="White"
          name="test1"
          color="white"
          border="2px solid black"
        />

        <Input
          handleChange={handleChange}
          value="pink"
          title="Pink"
          name="test1"
          color="pink"
        />

        <Input
          handleChange={handleChange}
          value="brown"
          title="Brown"
          name="test1"
          color="brown"
        />

        <Input
          handleChange={handleChange}
          value="beige"
          title="Beige"
          name="test1"
          color="beige"
        />

        <Input
          handleChange={handleChange}
          value="navy"
          title="Navy"
          name="test1"
          color="navy"
        />

        <Input
          handleChange={handleChange}
          value="teal"
          title="Teal"
          name="test1"
          color="teal"
        />

        <Input
          handleChange={handleChange}
          value="olive"
          title="Olive"
          name="test1"
          color="olive"
        />

        <Input
          handleChange={handleChange}
          value="coral"
          title="Coral"
          name="test1"
          color="coral"
        />

        <Input
          handleChange={handleChange}
          value="lavender"
          title="Lavender"
          name="test1"
          color="lavender"
        />

        <Input
          handleChange={handleChange}
          value="gold"
          title="Gold"
          name="test1"
          color="gold"
        />

        <Input
          handleChange={handleChange}
          value="silver"
          title="Silver"
          name="test1"
          color="silver"
        />
      </div>
    </>
  );
};

export default Colors;
