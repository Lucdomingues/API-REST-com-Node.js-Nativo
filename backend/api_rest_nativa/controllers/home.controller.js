const { contentType } = require("../utils/response_default");

const homeController = async (_req, res) => {
  res.writeHead(200, contentType.json);
  res.end(JSON.stringify({ status: "ok" }));
  return;
};
module.exports = homeController;
