const { contentType } = require("../utils/response_default");

const notFoundController = (_req, res) => {
  res.writeHead(404, contentType.json);
  res.end(JSON.stringify({ error: "Rota não encontrada" }));
  return;
};

module.exports = notFoundController;
