const AppError = require("../error/appError");

const id_autoIncrement = ({data}) => { 
  const lastElement = data.at(-1); // pega o último elemento do array, para pegarmos o ultimo id
  const lastId = lastElement.id;
  const newId = lastId + 1;

  if(data.length === 0) throw new AppError("Erro: o arquivo está vázio!", 400);

  const booleanIdIncludes = data.some((element) => element.id === newId);

  if (booleanIdIncludes) throw new AppError("Erro: o id de incremento já existe!", 400);

  return newId;
};

module.exports = id_autoIncrement;