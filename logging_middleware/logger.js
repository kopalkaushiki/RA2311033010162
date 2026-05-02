const axios = require("axios");
require("dotenv").config();

const Log = async (stack, level, pkg, message) => {
  try {
    const response = await axios.post(
      `${process.env.BASE_URL}/evaluation-service/logs`,
      {
        stack: stack.toLowerCase(),
        level: level.toLowerCase(),
        package: pkg.toLowerCase(),
        message: message
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.ACCESS_TOKEN}`,
          "Content-Type": "application/json"
        }
      }
    );

    console.log("Log sent:", response.data);
  } catch (error) {
    console.error("Logging failed:", error.response?.data || error.message);
  }
};

module.exports = Log;
