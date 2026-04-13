const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;
const SECRET_KEY = "mysecretkey";

// Temporary storage
let users = [];
let products = [];

// ================= REGISTER =================
app.post("/register", (req, res) => {
    const { email, password } = req.body;

    const existingUser = users.find((u) => u.email === email);

    if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
    }

    users.push({ email, password });

    res.json({ message: "User registered successfully" });
});

// ================= LOGIN (JWT) =================
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    const user = users.find(
        (u) => u.email === email && u.password === password
    );

    if (user) {
        const token = jwt.sign({ email }, SECRET_KEY, { expiresIn: "1h" });

        res.json({
            message: "Login successful",
            token,
        });
    } else {
        res.status(401).json({ message: "Invalid credentials" });
    }
});

// ================= PRODUCTS =================

// Get products
app.get("/products", (req, res) => {
    res.json(products);
});

// Add product
app.post("/add-product", (req, res) => {
    const { name, price, image } = req.body;

    const newProduct = {
        id: Date.now(),
        name,
        price,
        image,
    };

    products.push(newProduct);

    res.json({ message: "Product added" });
});

// Delete product
app.delete("/product/:id", (req, res) => {
    const id = parseInt(req.params.id);
    products = products.filter((p) => p.id !== id);

    res.json({ message: "Product deleted" });
});

// ================= START SERVER =================
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});