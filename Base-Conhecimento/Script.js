let cardcontainer = document.querySelector(".card-container");
let campoBusca = document.querySelector("header input");
let dados = [];
 
async function carregarDados() {
    // se os dados já foram carregados, não faz nada
    if (dados.length > 0) return;
 
    if (dados.length === 0) {
        try {
            let resposta = await fetch("data.json");
            dados = await resposta.json();
        } catch (erro) {
            console.error("Falha ao buscar dados:", erro);
        }
    }
}
 
function filtrarErenderizar() {
    const termoBusca = campoBusca.value.toLowerCase();
 
    const dadosFiltrados = dados.filter(dado =>
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descrição.toLowerCase().includes(termoBusca)
    );
 
    renderizarCards(dadosFiltrados);
}
 
function renderizarCards(dadosParaRenderizar) {
    cardcontainer.innerHTML = "";
    for (let dado of dadosParaRenderizar) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p>${dado.criacao}</p>
            <p>${dado.descrição}</p>
            <a href="${dado.link}" target ="_blank">Saiba mais</a>
        `;
        cardcontainer.appendChild(article);
    }
}
 
async function iniciar() {
    await carregarDados();
    renderizarCards(dados); // Mostra todos os cards inicialmente
    campoBusca.addEventListener('input', filtrarErenderizar); // Filtra ao digitar
}
 
iniciar();