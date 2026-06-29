const formulario = document.getElementById("formContato");
const status = document.getElementById("mensagemStatus");
//Faz a validação quando o formulario é enviado
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();
    //Verifica se os campos foram preenchidos
    if (nome === "" || email === "" || mensagem === "") {
        status.textContent = "Todos os campos são obrigatórios.";
        status.className = "erro";
        return;
    }
    //Verifica se o email é válido
    if (!email.includes("@") || !email.includes(".")) {
        status.textContent = "Digite um e-mail válido.";
        status.className = "erro";
        return;
    }
    //Envia a mensagem de sucesso e limpa o formulario
    status.textContent = "Mensagem enviada com sucesso!";
    status.className = "sucesso";

formulario.reset();

    
});
