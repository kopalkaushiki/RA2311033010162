const express = require("express");
const cors = require("cors");
require("dotenv").config();

const notificationRoutes = require("./routes/notificationRoutes");
const startScheduler = require("../vehicle_maintenance_scheduler/scheduler");
const Log = require("../logging_middleware/logger");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api", notificationRoutes);

//check
app.get("/", async (req, res) => {
  await Log("backend", "info", "route", "Health check hit");
  res.send("Server running 🚀");
});

// start scheduler
startScheduler();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});