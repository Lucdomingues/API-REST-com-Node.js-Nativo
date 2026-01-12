const fsp = require("fs/promises");
const { resolve } = require("node:path");

const readFileGeneric = async (file) => {
  if (typeof file !== "string") {
    console.error("Arquivo precisa ser uma string!");
    return;
  }

  const reading = (await fsp.readFile(resolve(__dirname, "..", file))).toString();

  return reading;
};

const writeFileGeneric = async (file, data) => {
  if (typeof file !== "string") {
    console.error("Arquivo precisa ser uma string!");
    return;
  }

  await fsp.writeFile(resolve(__dirname, "..", file), data);

  return true;
};

module.exports = {
    readFileGeneric,
    writeFileGeneric
};