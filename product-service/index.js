import express from "express";

const app = express();

const PORT = process.env.PORT || 3002;

app.get("/api/products", (req, res) => {
  res.json({ id: 1, name: "Product 1" });
});

app.listen(PORT, () => {
  console.log(`Product service is running on port ${PORT}`);
});
