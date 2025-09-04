import express from "express";

const app = express();

const PORT = process.env.PORT || 3001;

app.get("/api/users", (req, res) => {
  res.json({
    users: [
      { id: 1, name: "John Doe", email: "john@email.com" },
      { id: 2, name: "Jane Smith", email: "jane@email.com" },
    ],
  });
});

app.listen(PORT, () => {
  console.log(`User service is running on port ${PORT}`);
});
