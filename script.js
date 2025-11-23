let cardContainer = document.querySelector(".card-container");
let campoBusca = document.querySelector("input[type='text']");
let dados = [];

// Função para carregar os dados do JSON uma única vez
async function carregarDados() {
    let resposta = await fetch("./data.json");
    dados = await resposta.json();
    renderizarCards(dados); // Exibe todos os cards inicialmente
}

// Chama a função para carregar os dados assim que o script for lido
carregarDados();

function iniciarBusca() {
    const termoBusca = campoBusca.value.toLowerCase();
    const resultados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descricao.toLowerCase().includes(termoBusca)
    );
    renderizarCards(resultados);
}

function renderizarCards(dados) {
    // Limpa os cards existentes antes de renderizar os novos
    cardContainer.innerHTML = "";
    for (let dado of dados){
        let textoSeparado = dado.tags.join(", ");
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p class="tags">${textoSeparado}</p>
            <p>${dado.data_criacao}</p>
            <p>${dado.descricao}</p>
            <a href="${dado.link}" target="_blank">Saiba Mais</a>
        `;
        cardContainer.appendChild(article);
    }
}
