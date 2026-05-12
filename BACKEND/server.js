const express = require("express");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

const PORT = 3000;

const SECRET_KEY = "jwt_secret";

// LOGIN FIXO
const usuario = {
  email: "Paola",
  senha: "1305"
};

// LOGIN
app.post("/login", (req, res) => {

  const { email, senha } = req.body;

  console.log(email);
  console.log(senha);

  if(
    email === usuario.email &&
    senha === usuario.senha
  ){

    const token = jwt.sign(
      { email },
      SECRET_KEY,
      { expiresIn: "1h" }
    );

    return res.json({
      mensagem: "Login correto",
      token
    });
  }

  return res.status(401).json({
    mensagem: "Login inválido"
  });

});

// ROTA PROTEGIDA
app.get("/grupo", (req, res) => {

  const authHeader =
    req.headers["authorization"];

  if(!authHeader){
    return res.status(401).json({
      mensagem: "Token não enviado"
    });
  }

  const token =
    authHeader.split(" ")[1];

  jwt.verify(
    token,
    SECRET_KEY,
    (erro, decoded) => {

      if(erro){
        return res.status(401).json({
          mensagem: "Token inválido"
        });
      }

      return res.json({
        mensagem: "Acesso autorizado",
        usuario: decoded
      });

    }
  );
});

app.listen(PORT, () => {
  console.log(
    `Servidor rodando em http://localhost:${PORT}`
  );
});