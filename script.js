const muralLista = document.getElementById("mural-lista");
const ordenarBtn = document.getElementById("ordenar-btn");
const recadoForm = document.getElementById("recado-form");
const API_URL = "https://api-mural.onrender.com/recados";

let recados = [];

// Buscar recados da API
fetch(API_URL)
    .then(response => {
        if (!response.ok) throw new Error("Erro ao buscar recados");
        return response.json();
    })
    .then(data => {
        recados = data;
        renderMural(recados);
    })
    .catch(error => {
        muralLista.innerHTML = `<li>Erro: ${error.message}</li>`;
    });

// Renderizar mural
function renderMural(lista) {
    muralLista.innerHTML = "";
    lista.forEach(recado => {
        const li = document.createElement("li");
        li.classList.add("mural-card");

        const autor = document.createElement("div");
        autor.classList.add("autor");
        autor.textContent = recado.autor;

        const mensagem = document.createElement("div");
        mensagem.classList.add("mensagem");
        mensagem.textContent = recado.mensagem;

        const data = document.createElement("div");
        data.classList.add("data");
        const dataFormatada = new Date(recado.data_criacao)
            .toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
        data.textContent = dataFormatada;

        li.appendChild(autor);
        li.appendChild(mensagem);
        li.appendChild(data);
        muralLista.appendChild(li);
    });

    aplicarInclinacoes();
}

// Inclinacoes aleatórias
function aplicarInclinacoes() {
    const inclinacoes = ["inclinar-1", "inclinar-2", "inclinar-3", "inclinar-4"];
    muralLista.querySelectorAll(".mural-card").forEach(card => {
        const randomClass = inclinacoes[Math.floor(Math.random() * inclinacoes.length)];
        card.classList.add(randomClass);
    });
}

// Ordenar por autor
ordenarBtn.addEventListener("click", () => {
    const recadosOrdenados = [...recados].sort((a, b) =>
        a.autor.localeCompare(b.autor, "pt-BR", { sensitivity: "base" })
    );
    renderMural(recadosOrdenados);
});

// Enviar novo recado
recadoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const autor = document.getElementById("autor").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if (!autor || !mensagem) {
        alert("Preencha todos os campos!");
        return;
    }

    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ autor, mensagem })
    })
    .then(response => {
        if (!response.ok) throw new Error("Erro ao enviar recado");
        return response.json();
    })
    .then(novoRecado => {
        recados.push(novoRecado);
        renderMural(recados);
        recadoForm.reset();
    })
    .catch(error => alert(error.message));
});
