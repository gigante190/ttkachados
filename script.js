function exibirProdutos(produtosFiltrados) {
  const container = document.getElementById("produtos-container");
  container.innerHTML = "";

  produtosFiltrados.forEach(produto => {
    const card = document.createElement("div");
    card.className = "produto";

    // Verifica se é favorito
    const favorito = isFavorito(produto.name) ? "❤️" : "🤍";

    card.innerHTML = `
      <img src="${produto.imagem}" alt="${produto.name}" />
      <h3>${produto.name}</h3>
      <p>${produto.preco}</p>
      <button class="favorito-btn" onclick="toggleFavorito('${produto.name}')">${favorito}</button>
      <a href="${produto.link}" target="_blank">Ver na Shopee</a>
      <p style="font-size:0.95em;color:#555;">Código do produto: <b>${produto.codigo || '-'}</b></p>
    `;

    container.appendChild(card);
  });
}

// Função para filtrar os produtos por categoria
function filtrarCategoria(categoria) {
  window.categoriaAtual = categoria;
  if (categoria === "todos") {
    exibirProdutos(produtos);
  } else {
    const filtrados = produtos.filter(produto => produto.categoria === categoria);
    exibirProdutos(filtrados);
  }
}

// Funções de favorito
function isFavorito(nome) {
  const favoritos = JSON.parse(localStorage.getItem('favoritos') || '[]');
  return favoritos.includes(nome);
}

function toggleFavorito(nome) {
  let favoritos = JSON.parse(localStorage.getItem('favoritos') || '[]');
  if (favoritos.includes(nome)) {
    favoritos = favoritos.filter(fav => fav !== nome);
  } else {
    favoritos.push(nome);
  }
  localStorage.setItem('favoritos', JSON.stringify(favoritos));
  filtrarCategoria(window.categoriaAtual || 'todos');
}

// Espera o DOM carregar para exibir todos os produtos inicialmente
document.addEventListener("DOMContentLoaded", () => {
  exibirProdutos(produtos);
});