const Log = require("./logging_middleware/logger");

(async () => {
  await Log("backend", "error", "handler", "test log message");
})();