// server/index.js
const express = require("express");
const cors = require("cors");
const dashboardRouter = require("./routes/dashboard");
const integrationsRouter = require("./routes/integrations");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Simple test route
app.get("/", (req, res) => {
  res.json({ message: "Server is running 🚀" });
});

// API routes
app.use("/api", dashboardRouter);
app.use("/api/integrations", integrationsRouter);

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
