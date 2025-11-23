let cardContainer = document.querySelector('.card-container');
let inputBusca = document.querySelector('#input-busca');

let dados = [];

async function carregarDados() {
    try {
        const resposta = await fetch('data.json');
        dados = await resposta.json();
        renderizarCards(dados);
    } catch (error) {
        console.error("Erro ao buscar os dados:", error);
    }
}

function buscar() {
    const termoBuscado = inputBusca.value.toLowerCase();
    const dadosFiltrados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBuscado) || 
        dado.descrição.toLowerCase().includes(termoBuscado)
    );
    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ''; // Limpa os cards existentes
    for (let dado of dados) {
        let article = document.createElement('article');
        article.classList.add('card');
        article.innerHTML = `
            <h3>${dado.nome}</h3>
            <p>${dado.descrição}</p>
            <a href="${dado.link}" target="_blank">Saiba mais</a>
        `;
        cardContainer.appendChild(article);
    }
}

carregarDados();