import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/products")
      .then(res => setProducts(res.data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Dashboard</h2>

      <button onClick={() => {
        localStorage.removeItem("token");
        window.location.href = "/";
      }}>
        Logout
      </button>

      <h3>Products</h3>

      {products.map((p) => (
        <div key={p.id}>
          <p>{p.name} - ₹{p.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;