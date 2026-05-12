async function login(){

  const email =
    document.getElementById("email").value;

  const senha =
    document.getElementById("senha").value;

  try{

    const resposta = await fetch(
      "http://localhost:3000/login",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          email,
          senha
        })
      }
    );

    const dados = await resposta.json();

    if(resposta.ok){

      localStorage.setItem(
        "token",
        dados.token
      );

      // REDIRECIONA
      window.location.replace("grupo.html");

    }else{

      document.getElementById(
        "mensagem"
      ).innerText = dados.mensagem;

    }

  }catch(erro){

    document.getElementById(
      "mensagem"
    ).innerText =
      "Erro ao conectar com o servidor";

    console.log(erro);

  }
}