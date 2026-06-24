const formulario = document.getElementById("formCadastro");

formulario.addEventListener("submit", function(event) {
    event.preventDefault(); // Impede o recarregamento da página

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    if (nome === "" || email === "" || senha === "") {
        document.getElementById("mensagem").textContent =
            "Preencha todos os campos!";
        return;
    }



    console.log({
        nome,
        email,
        senha
    });

    window.location.href = "index.html";
});