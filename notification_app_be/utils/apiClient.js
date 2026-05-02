const axios = require("axios");
require("dotenv").config();

const apiClient = axios.create({
  baseURL: process.env.BASE_URL,
  headers: {
    Authorization: `Bearer ${process.env.ACCESS_TOKEN}`,
    "Content-Type": "application/json"
  }
});

//  Fetch depots
const getDepots = async () => {
  return await apiClient.get("/evaluation-service/depots");
};

// Fetch vehicles
const getVehicles = async () => {
  return await apiClient.get("/evaluation-service/vehicles");
};

module.exports = {
  apiClient,
  getDepots,
  getVehicles
};