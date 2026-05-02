const cron = require("node-cron");
const Log = require("../logging_middleware/logger");
const { getDepots, getVehicles } = require("../notification_app_be/utils/apiClient");

//KNAPSACK 
const knapsack = (capacity, tasks) => {
  const n = tasks.length;

  const dp = Array(n + 1)
    .fill()
    .map(() => Array(capacity + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    const { Duration, Impact } = tasks[i - 1];

    for (let w = 0; w <= capacity; w++) {
      if (Duration <= w) {
        dp[i][w] = Math.max(
          dp[i - 1][w],
          Impact + dp[i - 1][w - Duration]
        );
      } else {
        dp[i][w] = dp[i - 1][w];
      }
    }
  }

  return dp[n][capacity];
};

//SCHEDULER
const startScheduler = () => {
  cron.schedule("*/1 * * * *", async () => {
    try {
      console.log("Running scheduled job...");

      await Log("backend", "info", "service", "Scheduler started");

      // 🔹 Fetch data
      const depotsRes = await getDepots();
      const vehiclesRes = await getVehicles();

      const depots = depotsRes.data.depots;
      const vehicles = vehiclesRes.data.vehicles;

      await Log("backend", "info", "service", "Fetched depots and vehicles");

      //Process each depot
      for (const depot of depots) {
        const capacity = depot.mechanicHours;

        const maxImpact = knapsack(capacity, vehicles);

        console.log(`Depot ${depot.ID} → Max Impact: ${maxImpact}`);

        await Log(
          "backend",
          "info",
          "service",
          `Depot ${depot.ID} processed with max impact ${maxImpact}`
        );
      }

    } catch (error) {
      console.error(error.message);

      await Log("backend", "error", "service", error.message);
    }
  });
};

module.exports = startScheduler;