const {
  validateReqUser,
  validateUserExists,
  validateEmail,
  validateEmailExist,
} = require("../validations/valideteReqUser");
const { readFileGeneric, writeFileGeneric } = require("../utils/fs_utils");
const id_autoIncrement = require("../utils/id_generator");

const getUser = async () => {
  const readUsers = await readFileGeneric("users.json");

  const userParsed = JSON.parse(readUsers.toString());

  validateUserExists(userParsed.data.length); // valida se data está vázio

  return userParsed;
};

const getById = async (id) => {
  const {data} = await getUser();

  const userId = data.find(
    // find tipo um filter, mas nos torna apenas o primeiro elemento que satisfaz a condição - Performance
    (element) => element.id === id
  ); // pegamos o usuario com o respectivo id

  validateUserExists(userId); // valida se o usuário existe

  return userId;
};

const createUser = async (name, email) => {
  validateReqUser(name, email); // Validação de dados

  const data = await getUser();

  const id = id_autoIncrement(data); // gera um id

  const body = {
    id,
    name,
    email,
  };

  const emailExist = data.data.some(
    (element) => element.email === body.email
  );

  validateEmailExist(emailExist);

  data.data.push(body); // adiciona o data no final do array
  
  await writeFileGeneric("users.json", JSON.stringify(data));

  return body; // Retorna apenas o usuário novo
};

const updateUser = async (id, name, email) => {
  const data = await getUser();
  
  const user = data.data.some((e) => e.id === id);
  validateUserExists(user); // valida se o usuário existe para o update

  if (Boolean(email)) validateEmail(email); // se o email existir valida o formato do email

  data.data = data.data.map((e) => {
    // atualiza os dados do usuário e faz um spread nos dados já armazenados
    if (e.id !== id) return e; // se não for o elemento que queremos já o retornamos e interamos no novo array

    return {
      // caso seja o elemento que queremos, recriamos ele
      ...e, // spreadamos os dados que já possui, como id por exemplo
      ...(name && { name }), // o operador && retorna o operando dependendo se é falsy ou truthy, ou seja, se name for truthy retorna name
      // irá retornar name, e para isso precisamos spreadar ...(name && {name}) --> {name: "name"} --> name: "name";
      ...(email && { email }),
    };
  });

  const userRetorned = data.data.find((e) => e.id === id);

  await writeFileGeneric("users.json", JSON.stringify(data));

  return userRetorned;
};

const deleteUser = async (id) => {
  const data = await getUser();

  const user = data.data.some((e) => e.id === id);
  validateUserExists(user);

  data.data = data.data.filter((e) => e.id !== id); // retorna um novo array sem o usuário com id correspondente

  await writeFileGeneric("users.json", JSON.stringify(data));

  return { message: "Usuário removido com sucesso!" };
};

module.exports = { getUser, getById, createUser, updateUser, deleteUser };
