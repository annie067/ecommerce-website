import { useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const categories = [
    "friend",
    "family",
    "mother",
    "father",
    "girlfriend",
    "boyfriend"
  ];

  return (
    <div style={{
      width: "220px",
      background: "#2c3e50",
      color: "white",
      padding: "20px",
      height: "100vh"
    }}>
      <h2>🎁 Categories</h2>

      {categories.map((cat) => (
        <p
          key={cat}
          style={{ cursor: "pointer", margin: "10px 0" }}
          onClick={() => navigate(`/category/${cat}`)}
        >
          {cat.toUpperCase()}
        </p>
      ))}
    </div>
  );
}

export default Sidebar;