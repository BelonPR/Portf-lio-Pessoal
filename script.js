const formulario = document.getElementById("formContato");
const status = document.getElementById("mensagemStatus");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if (nome === "" || email === "" || mensagem === "") {
        status.textContent = "Todos os campos são obrigatórios.";
        status.className = "erro";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        status.textContent = "Digite um e-mail válido.";
        status.className = "erro";
        return;
    }

    status.textContent = "Mensagem enviada com sucesso!";
    status.className = "sucesso";

formulario.reset();

    
});