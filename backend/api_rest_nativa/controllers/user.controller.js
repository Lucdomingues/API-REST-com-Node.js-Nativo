const { contentType } = require("../utils/response_default");
const { getUser, getById, createUser, updateUser, deleteUser } = require("../services/user.services");
const { handlerError } = require("../error/appError");
const { validateReqId } = require("../validations/valideteReqUser");

const getUserController = async (_req, res) => {
  try {
    const users = await getUser();

    res.writeHead(200, contentType.json);
    res.end(JSON.stringify(users));
  } catch (err) {
    handlerError(err, res);
  }
};

const getByIdController = async (_req, res, id_url) => {
  try {
    const id = Number(id_url); // se não for um número não vai ser convertido, logo, não passa na verificação

    validateReqId(id); // valida se id é um número valido e não NaN

    const userId = await getById(id);

    res.writeHead(200, contentType.json);
    res.end(JSON.stringify(userId));
  } catch (err) {
    handlerError(err, res);
  }
};

const createUserController = async (req, res) => {
  // recebendo dados do body da requisição, aqui não existe req.body, o body é uma Stream, quem passa os dados writeable quem recebe readable
  // primeiro vamos criar um acumulador para ir acumulando os chunks que chegarem
  let body = "";

  // Escutar os chunks que estão vindo, os chunks são buffers, logo precisamos converter para strings
  req.on("data", (chunk) => {
    body += chunk.toString(); // body irá receber e guardar chunks convertidos para string
  });

  // req finalizou, não vai vir mais chunks
  req.on("end", async () => {
    try {
      const { name, email } = JSON.parse(body);

      const userCreated = await createUser(name, email);

      res.writeHead(201, contentType.json);
      res.end(JSON.stringify(userCreated));
    } catch (err) {
      handlerError(err, res);
    }
  });
};

const updateUserController = async (req, res, id_url) => {
  let body = "";

  req.on("data", (chunk) => (body += chunk.toString()));

  // finalizou não vai vir mais chunk
  req.on("end", async () => {
    try {
      const id = Number(id_url); // se não for um número não vai ser convertido, logo, não passa na verificação
      validateReqId(id); // valida se id é um número valido e não NaN

      const { name, email } = JSON.parse(body);

      const userUpdated = await updateUser(id, name, email);

      res.writeHead(200, contentType.json);
      res.end(JSON.stringify(userUpdated));
    } catch (err) {
      handlerError(err, res);
    }
  });
};

const removeUserController = async (_req, res, id_url) => {
  try {
    const id = Number(id_url);
    
    validateReqId(id);

    const removedUser = await deleteUser(id);
    
    res.writeHead(200, contentType.json);
    res.end(JSON.stringify(removedUser));
  } catch (err) {
    handlerError(err, res);
  }
};

module.exports = {
  getUserController,
  getByIdController,
  createUserController,
  updateUserController,
  removeUserController
};
