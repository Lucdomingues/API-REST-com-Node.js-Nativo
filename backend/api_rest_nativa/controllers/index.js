const homeController = require("./home.controller");
const notFoundController = require("./notFound.controller");
const {
  getUserController,
  getByIdController,
  createUserController,
  updateUserController,
  removeUserController
} = require("./user.controller");

module.exports = {
  notFoundController,
  homeController,
  getUserController,
  getByIdController,
  createUserController,
  updateUserController,
  removeUserController
};
