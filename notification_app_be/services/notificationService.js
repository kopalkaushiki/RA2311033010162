const Log = require("../../logging_middleware/logger");

const sendNotification = async (data) => {
  try {
    //notification logic
    console.log("Sending notification:", data);

    await Log("backend", "info", "service", "Notification sent successfully");

    return { success: true, message: "Notification processed" };
  } catch (error) {
    await Log("backend", "error", "service", error.message);
    throw error;
  }
};

module.exports = { sendNotification };