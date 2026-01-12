const { AppError } = require("../error/appError");

const validateInput = (...inputs) => {
  const isValid = inputs.some((e) => !e);
  if (isValid)
    throw new AppError("É necessário campo name e campo email!", 400); // verifica se os dois campos existem
};
const validateType = (type, ...inputs) => {
  const isValid = inputs.some((e) => typeof e !== type);

  if (isValid)
    throw new AppError(`É necessário que os campos sejam ${type}!`, 400); // verifica se os dois campos recebem type correto
};
const validateEmail = (email) => {
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  // esse regex irá validar:
  // tem @, tem pelo menos um ., não tem espaço, não começa nem termina errados
  if (!regexEmail.test(email))
    throw new AppError(
      "É necessário que o campo email possua uma email válido!",
      400
    ); // verifica se o campo email recebe um email válido
};

const validateEmailExist = (emailExist) => {
if (emailExist) throw new AppError("Esse email já existe!", 400);

return true;
};

const validateReqUser = (name, email) => {
  validateInput(name, email);
  validateType("string", name, email); // valida que o tipo dos campos são strings
  validateEmail(email);

  return true;
};

const validateReqId = (id) => {
  if (Number.isNaN(id)) {
    // se id for NaN res será error, ou seja, se no caso não for um número
    throw new AppError("Erro nos atributos passados na requisição!", 400);
  }

  return true;
};

const validateUserExists = (user) => {
  if (!user) {
    throw new AppError("Usuário não encontrado!", 404);
  }

  return true;
};

module.exports = {
  validateInput,
  validateType,
  validateEmail,
  validateReqId,
  validateReqUser,
  validateUserExists,
  validateEmailExist
};
