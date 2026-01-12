const http = require("node:http");
const path = require("node:path");
const fs = require("node:fs");
const {
  homeController,
  notFoundController,
  getUserController,
  getByIdController,
  createUserController,
  updateUserController,
  removeUserController
} = require("./controllers/index.js");
const urlParams = require("./utils/url_params.js");
const { handlerError } = require("./error/appError.js");

const PORT = 3000;

// Caminho da pasta do frontend
const frontendPath = path.join(__dirname, "../../frontend/src"); // caminho da pasta que contém o frontend

const server = http.createServer(async (req, res) => {
  // // CORS - aqui não é necessário, pois o front está sendo servido pelo back, são da mesma origin
  // res.setHeader("Access-Control-Allow-Origin", "*");
  // res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  // res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  // res.setHeader("Content-Type", "application/json");

  // // Preflight
  // if (req.method === "OPTIONS") {
  //   res.writeHead(200);
  //   res.end();
  //   return;
  // }

  try {
    const urlResolved = urlParams(req, "/");

    // ==================== Servir Front-end ====================
    if (req.method === "GET") {
      // Se a rota não for uma API
      if (req.url === "/" || req.url.startsWith("/src") || req.url.endsWith(".js") || req.url.endsWith(".css") || req.url.endsWith(".html")) {
        // Definir arquivo a ser servido
        let filePath = req.url === "/" ? "index.html" : req.url.substring(1);
        filePath = path.join(frontendPath, filePath);

        // Determinar content-type
        let ext = path.extname(filePath);  // pega a extensão do arquivo, ex: .js
        let type = "text/plain"; // tipo de conteúdo
        if (ext === ".html") type = "text/html"; // a extensão é igual a .html = type recebe html
        if (ext === ".js") type = "text/javascript";
        if (ext === ".css") type = "text/css";
        if (ext === ".json") type = "application/json";
        if (ext === ".png") type = "image/png";
        if (ext === ".jpg" || ext === ".jpeg") type = "image/jpeg";

        if (fs.existsSync(filePath)) { // se algum arquivo no front existir retorna o coteúdo se não 404
          const content = fs.readFileSync(filePath);
          res.writeHead(200, { "Content-Type": type });
          res.end(content);
          return;
        } else {
          // Arquivo não encontrado
          res.writeHead(404, { "Content-Type": "text/plain" });
          res.end("Arquivo não encontrado");
          return;
        }
      }
    }

    // ==================== Rotas API ====================
    // Health
    if (req.method === "GET" && req.url === "/health") {
      await homeController(req, res);
      return;
    }

    // Get Users
    if (req.method === "GET" && req.url === "/users") {
      await getUserController(req, res);
      return;
    }

    // Get By Id
    if (req.method === "GET" && urlResolved[0] === "users" && urlResolved[1]) {
      await getByIdController(req, res, urlResolved[1]);
      return;
    }

    // Post Users
    if (req.method === "POST" && req.url === "/users") {
      await createUserController(req, res);
      return;
    }

    // Put Users
    if (req.method === "PUT" && urlResolved[0] === "users" && urlResolved[1]) {
      await updateUserController(req, res, urlResolved[1]);
      return;
    }

    // Delete Users
    if (req.method === "DELETE" && urlResolved[0] === "users" && urlResolved[1]) {
      await removeUserController(req, res, urlResolved[1]);
      return;
    }

    // 404 para rotas não mapeadas
    notFoundController(req, res);
    return;

  } catch (err) {
    handlerError(err, res);
  }
});

server.listen(PORT, () => console.log("Servidor Rodando!"));
