const cadastroForm = document.getElementById("cadastro-form");
const API_URL = "https://api-mural.onrender.com/usuarios";

cadastroForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();

    if (!nome || !email || !senha) {
        alert("Preencha todos os campos!");
        return;
    }

    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, email, senha })
    })
    .then(response => {
        if (!response.ok) throw new Error("Erro ao cadastrar usuário");
        return response.json();
    })
    .then(() => {
        alert("Cadastro realizado com sucesso!");
        window.location.href = "index.html";
    })
    .catch(error => alert(error.message));
});
