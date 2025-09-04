import express from "express";

const app = express();

const PORT = process.env.PORT || 3002;

app.get("/api/products", (req, res) => {
  res.json({
    products: [
      { id: 1, name: "Product 1", price: 29.99 },
      { id: 2, name: "Product 2", price: 49.99 },
    ],
  });
});

app.listen(PORT, () => {
  console.log(`Product service is running on port ${PORT}`);
});
