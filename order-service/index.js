import express from "express";

const app = express();

const PORT = process.env.PORT || 3003;

app.get("/api/orders", (req, res) => {
  res.json({ id: 1, name: "Order 1" });
});

app.listen(PORT, () => {
  console.log(`order service is running on port ${PORT}`);
});
