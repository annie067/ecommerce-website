import { useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function Category() {
  const { name } = useParams();

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ padding: "20px" }}>
        <h2>{name.toUpperCase()} Gifts 🎁</h2>

        <p>Products will show here...</p>
      </div>
    </div>
  );
}

export default Category;