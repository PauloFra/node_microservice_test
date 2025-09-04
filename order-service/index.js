import express from "express";
import communicator from "../communicator/index.js";
const app = express();

const PORT = process.env.PORT || 3003;

app.get("/api/orders", async (req, res) => {
  try {
    const mockOrders = {
      orders: [
        { id: 1, user_id: 1, product_id: 1, quantity: 2, status: "pending" },
        { id: 2, user_id: 2, product_id: 2, quantity: 1, status: "completed" },
      ],
    };

    const users = await communicator.getUsers();
    const products = await communicator.getProducts();

    const detailedOrders = mockOrders.orders.map((order) => {
      const user = users.users.find((u) => u.id === order.user_id);
      const product = products.products.find((p) => p.id === order.product_id);
      return {
        ...order,
        user,
        product,
      };
    });

    res.json({ orders: detailedOrders });
  } catch (error) {
    console.error("Error in /api/orders:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.get("/api/health", (req, res) => {
  res.json({ message: "Order service is running" });
});

app.listen(PORT, () => {
  console.log(`order service is running on port ${PORT}`);
});
