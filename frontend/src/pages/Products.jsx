import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Products() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:5000/products");
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setError("");

    if (!name || !price || !image) {
      setError("All fields are required");
      return;
    }

    await axios.post("http://localhost:5000/add-product", {
      name,
      price,
      image,
    });

    setName("");
    setPrice("");
    setImage("");
    fetchProducts();
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/product/${id}`);
    fetchProducts();
  };

  return (
    <div style={{ display: "flex", fontFamily: "Arial" }}>

      {/* Sidebar */}
      <div style={{
        width: "220px",
        background: "#2c3e50",
        color: "white",
        padding: "20px",
        height: "100vh"
      }}>
        <h2>Admin Panel</h2>

        <button onClick={() => navigate("/dashboard")}>Dashboard</button>
        <br /><br />
        <button onClick={() => navigate("/products")}>Products</button>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: "30px" }}>
        <h1>Products 🛍️</h1>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <form onSubmit={handleAdd}>
          <input
            placeholder="Product Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />
          <br /><br />

          <input
            placeholder="Price"
            value={price}
            onChange={(e)=>setPrice(e.target.value)}
          />
          <br /><br />

          <input
            placeholder="Image URL"
            value={image}
            onChange={(e)=>setImage(e.target.value)}
          />
          <br /><br />

          <button type="submit">Add Product</button>
        </form>

        <h3>Product List</h3>

        {products.map((p) => (
          <div key={p.id} style={{ margin: "10px", padding: "10px", border: "1px solid #ccc" }}>
            <img src={p.image} alt="" width="100" />
            <p>{p.name}</p>
            <p>₹{p.price}</p>
            <button onClick={() => handleDelete(p.id)}>Delete</button>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Products;