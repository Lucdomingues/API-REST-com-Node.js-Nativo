const urlParams = (req, separador) => {
  const url = new URL(req.url, `http://${req.headers.host}`); // req.url entrega apenas /users/2 por exemplo, e o construtor de URL precisa do caminho absoluto
  //precisamos resolver o problema de query Strings, caso tenha /user/2?active=true, ou etc
  //para isso, usamos o URL e com ele pegamos apenas o pathname /users/2, no caso ?active=true ou qualquer outra querystring não vem junto

  const urlParams = url.pathname.split(separador).filter(Boolean); // Node nativo não temos suporte para conferir id como parametro, fazemos isso manualmente, aqui vamos separar os segmentos
  // o .filter(Boolean) vai remover espaços que sejam falsy
  // sem filtro ["", "users", "2", ""] com filtro ["users", "2"]
  return urlParams;
};

module.exports = urlParams;
