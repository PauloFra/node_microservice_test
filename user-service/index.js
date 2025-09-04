import express from "express";

const app = express();

const PORT = process.env.PORT || 3001;

app.get("/api/users", (req, res) => {
  res.json({ id: 1, name: "John Doe" });
});

app.listen(PORT, () => {
  console.log(`User service is running on port ${PORT}`);
});
