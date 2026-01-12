const { contentType } = require("../utils/response_default");
// Objetivo: Tratar erros semânticos, erros de regra de negócio
class AppError extends Error {
  // AppError será herdeira de Error
  constructor(message, statusCode = 400) {
    super(message); // Precisamos pegar a propriedade message do construtor da classe mãe
    this.statusCode = statusCode; // statusCode é propriedade de classe AppError apenas
  }
}

const handlerError = (err, res) => {
  // headersSent é uma propriedade do objeto res (ServerResponse) que indica:
  // Se os headers da resposta HTTP já foram enviados para o cliente
  // Ou seja, Node/Express não permite mudar a resposta depois que começou a enviar dados. Por isso, verificamos se os headers não foram enviados para lançar o erro
  if (!res.headersSent) {
    // se os headers não foram enviados
    if (err instanceof AppError) {
      // se o erro recebido pelo catch é uma instância da classe AppError(Tratar erro semântico)
      res.writeHead(err.statusCode, contentType.text);
      res.end(JSON.stringify({error: err.message}));
      return;
    }
    res.writeHead(500, contentType.text); // caso não seja erro semântico respondemos com erro 500, erro de servidor, erro técnico
    console.error(err.message);

    res.end(JSON.stringify({error: "Erro Interno!"}));
    return;
  } else {
    res.destroy(); // isso encerra a conexão com cliente, ele para de receber resposta, se caiu no catch e os headers foram enviados então não faz sentido responder, encerra
  }
};

module.exports = { AppError, handlerError };
