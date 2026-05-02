const { sendNotification } = require("../services/notificationService");
const Log = require("../../logging_middleware/logger");

const handleNotification = async (req, res) => {
  try {
    const response = await sendNotification(req.body);

    await Log("backend", "info", "controller", "Notification endpoint hit");

    res.status(200).json(response);
  } catch (error) {
    await Log("backend", "fatal", "controller", error.message);
    res.status(500).json({ error: "Something went wrong" });
  }
};

module.exports = { handleNotification };