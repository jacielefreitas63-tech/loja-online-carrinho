// Doce Viagem — loja fictícia
// Dados dos produtos (fictícios, apenas para demonstração)
const PRODUTOS = [
  { id: 1, nome: "Mochila Infantil Unicórnio", categoria: "infantil", preco: 129.9, precoAntigo: 159.9, emoji: "🎒", descricao: "Mochila infantil com bolso frontal, alças acolchoadas e material resistente à água." },
  { id: 2, nome: "Pelúcia Urso Viagem", categoria: "infantil", preco: 59.9, precoAntigo: null, emoji: "🧸", descricao: "Urso de pelúcia macio, companheiro ideal para viagens longas com as crianças." },
  { id: 3, nome: "Kit Lancheira Térmica", categoria: "infantil", preco: 89.9, precoAntigo: 109.9, emoji: "🍱", descricao: "Lancheira térmica com pote e garrafa, mantém o lanche fresquinho por horas." },
  { id: 4, nome: "Livro de Atividades de Viagem", categoria: "infantil", preco: 39.9, precoAntigo: null, emoji: "📚", descricao: "Livro com jogos, desenhos e desafios para entreter as crianças na estrada." },
  { id: 5, nome: "Mala de Rodinhas Infantil", categoria: "viagens", preco: 249.9, precoAntigo: 299.9, emoji: "🧳", descricao: "Mala de bordo infantil, leve, com rodinhas giratórias e alça retrátil." },
  { id: 6, nome: "Necessaire de Viagem Impermeável", categoria: "viagens", preco: 79.9, precoAntigo: null, emoji: "👜", descricao: "Necessaire compacta e impermeável, com vários compartimentos organizadores." },
  { id: 7, nome: "Travesseiro de Pescoço Infantil", categoria: "viagens", preco: 49.9, precoAntigo: 69.9, emoji: "😴", descricao: "Travesseiro de pescoço em formato de bichinho, para dormir confortável no carro e no avião." },
  { id: 8, nome: "Garrafa Térmica de Viagem", categoria: "viagens", preco: 69.9, precoAntigo: null, emoji: "🥤", descricao: "Garrafa térmica de 750 ml, mantém a bebida gelada por até 12 horas." },
  { id: 9, nome: "Kit Presente Aniversário", categoria: "presentes", preco: 99.9, precoAntigo: 129.9, emoji: "🎁", descricao: "Kit com caneca, cartão e doces artesanais, já embalado para presente." },
  { id: 10, nome: "Caneca Personalizada Viagem", categoria: "presentes", preco: 44.9, precoAntigo: null, emoji: "☕", descricao: "Caneca de cerâmica com estampa de viagem, ideal para presentear quem ama viajar." },
  { id: 11, nome: "Álbum de Memórias de Viagem", categoria: "presentes", preco: 119.9, precoAntigo: 149.9, emoji: "📸", descricao: "Álbum capa dura para guardar fotos, passagens e lembranças das viagens." },
  { id: 12, nome: "Kit Meias Divertidas (3 pares)", categoria: "presentes", preco: 34.9, precoAntigo: null, emoji: "🧦", descricao: "Kit com 3 pares de meias coloridas, presente simples e sempre útil." }
];

const FRETE_FIXO = 19.9;
const FRETE_GRATIS_A_PARTIR_DE = 199;
const WHATSAPP = "5511999999999";
const CHAVE_CARRINHO = "doce-viagem-carrinho";

const grade = document.getElementById("gradeProdutos");
const buscaInput = document.getElementById("busca");
const contadorResultados = document.getElementById("contadorResultados");
const semResultados = document.getElementById("semResultados");
const toast = document.getElementById("toast");

let categoriaAtiva = "todos";
let carrinho = carregarCarrinho();
let freteCalculado = null;

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function carregarCarrinho() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_CARRINHO) || "[]");
    return Array.isArray(salvo) ? salvo.filter((item) => PRODUTOS.some((p) => p.id === item.id)) : [];
  } catch (e) {
    return [];
  }
}

function salvarCarrinho() {
  localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
}

function mostrarToast(mensagem) {
  toast.textContent = mensagem;
  toast.classList.add("show");
  window.clearTimeout(mostrarToast.timer);
  mostrarToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function produtosFiltrados() {
  const termo = buscaInput.value.trim().toLowerCase();
  return PRODUTOS.filter((produto) => {
    const naCategoria = categoriaAtiva === "todos" || produto.categoria === categoriaAtiva;
    const noTermo = !termo || produto.nome.toLowerCase().includes(termo) || produto.descricao.toLowerCase().includes(termo);
    return naCategoria && noTermo;
  });
}

function renderizarProdutos() {
  const lista = produtosFiltrados();
  contadorResultados.textContent = `${lista.length} produto${lista.length === 1 ? "" : "s"} encontrado${lista.length === 1 ? "" : "s"}`;
  semResultados.hidden = lista.length > 0;

  grade.innerHTML = lista.map((produto) => `
    <article class="product">
      <div class="product-visual" aria-hidden="true">${produto.emoji}</div>
      <p class="category">${produto.categoria}</p>
      <h3>${produto.nome}</h3>
      <p>${produto.descricao}</p>
      <div class="price-row">
        <div>
          ${produto.precoAntigo ? `<span class="old-price">${formatarPreco(produto.precoAntigo)}</span>` : ""}
          <span class="price">${formatarPreco(produto.preco)}</span>
        </div>
        ${produto.precoAntigo ? '<span class="badge">Oferta</span>' : ""}
      </div>
      <button class="add-btn" type="button" data-adicionar="${produto.id}">Adicionar ao carrinho</button>
    </article>
  `).join("");
}

grade.addEventListener("click", (event) => {
  const botao = event.target.closest("[data-adicionar]");
  if (!botao) return;
  adicionarAoCarrinho(Number(botao.dataset.adicionar));
});

buscaInput.addEventListener("input", renderizarProdutos);

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    categoriaAtiva = chip.dataset.categoria;
    renderizarProdutos();
  });
});

// Menu mobile (mostra/oculta os filtros)
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const aberto = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(aberto));
});

// Carrinho
const drawer = document.getElementById("carrinho");
const backdrop = document.getElementById("backdrop");
const listaCarrinho = document.getElementById("listaCarrinho");
const carrinhoVazio = document.getElementById("carrinhoVazio");
const rodapeCarrinho = document.getElementById("rodapeCarrinho");
const contadorCarrinho = document.getElementById("contadorCarrinho");

function abrirCarrinho() {
  renderizarCarrinho();
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  backdrop.hidden = false;
}

function fecharCarrinho() {
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  backdrop.hidden = true;
}

document.getElementById("abrirCarrinho").addEventListener("click", abrirCarrinho);
document.getElementById("fecharCarrinho").addEventListener("click", fecharCarrinho);
backdrop.addEventListener("click", fecharCarrinho);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") fecharCarrinho();
});

function adicionarAoCarrinho(id) {
  const item = carrinho.find((i) => i.id === id);
  if (item) {
    item.quantidade += 1;
  } else {
    carrinho.push({ id, quantidade: 1 });
  }
  salvarCarrinho();
  atualizarContador();
  const produto = PRODUTOS.find((p) => p.id === id);
  mostrarToast(`${produto.nome} adicionado ao carrinho.`);
}

function atualizarContador() {
  const total = carrinho.reduce((soma, item) => soma + item.quantidade, 0);
  contadorCarrinho.textContent = String(total);
}

function subtotalCarrinho() {
  return carrinho.reduce((soma, item) => {
    const produto = PRODUTOS.find((p) => p.id === item.id);
    return soma + produto.preco * item.quantidade;
  }, 0);
}

function calcularFrete(subtotal) {
  if (subtotal === 0) return null;
  if (subtotal >= FRETE_GRATIS_A_PARTIR_DE) return 0;
  return freteCalculado !== null ? freteCalculado : FRETE_FIXO;
}

function renderizarCarrinho() {
  atualizarContador();
  carrinhoVazio.hidden = carrinho.length > 0;
  rodapeCarrinho.hidden = carrinho.length === 0;

  listaCarrinho.innerHTML = carrinho.map((item) => {
    const produto = PRODUTOS.find((p) => p.id === item.id);
    return `
      <li class="cart-item">
        <span class="thumb" aria-hidden="true">${produto.emoji}</span>
        <div>
          <h3>${produto.nome}</h3>
          <span class="unit">${formatarPreco(produto.preco)} cada</span>
          <div class="qty">
            <button type="button" data-diminuir="${produto.id}" aria-label="Diminuir quantidade">−</button>
            <span>${item.quantidade}</span>
            <button type="button" data-aumentar="${produto.id}" aria-label="Aumentar quantidade">+</button>
            <button type="button" class="remove" data-remover="${produto.id}">Remover</button>
          </div>
        </div>
        <span class="line-total">${formatarPreco(produto.preco * item.quantidade)}</span>
      </li>
    `;
  }).join("");

  const subtotal = subtotalCarrinho();
  const frete = calcularFrete(subtotal);
  document.getElementById("subtotal").textContent = formatarPreco(subtotal);
  document.getElementById("valorFrete").textContent = frete === null ? "—" : (frete === 0 ? "Grátis" : formatarPreco(frete));
  document.getElementById("total").textContent = formatarPreco(subtotal + (frete || 0));
}

listaCarrinho.addEventListener("click", (event) => {
  const aumentar = event.target.closest("[data-aumentar]");
  const diminuir = event.target.closest("[data-diminuir]");
  const remover = event.target.closest("[data-remover]");
  if (aumentar) {
    carrinho.find((i) => i.id === Number(aumentar.dataset.aumentar)).quantidade += 1;
  } else if (diminuir) {
    const item = carrinho.find((i) => i.id === Number(diminuir.dataset.diminuir));
    item.quantidade -= 1;
    if (item.quantidade <= 0) carrinho = carrinho.filter((i) => i.id !== item.id);
  } else if (remover) {
    carrinho = carrinho.filter((i) => i.id !== Number(remover.dataset.remover));
  } else {
    return;
  }
  salvarCarrinho();
  renderizarCarrinho();
});

document.getElementById("limparCarrinho").addEventListener("click", () => {
  carrinho = [];
  freteCalculado = null;
  document.getElementById("mensagemFrete").textContent = "Frete grátis em compras acima de R$ 199. Abaixo disso, R$ 19,90.";
  salvarCarrinho();
  renderizarCarrinho();
});

// Frete por CEP: simulação simples e determinística
// Regra demonstrativa: CEPs começando com 0–4 pagam R$ 19,90; 5–9 pagam R$ 29,90.
// Acima de R$ 199 o frete continua grátis.
const cepInput = document.getElementById("cep");
cepInput.addEventListener("input", () => {
  const digitos = cepInput.value.replace(/\D/g, "").slice(0, 8);
  cepInput.value = digitos.length > 5 ? `${digitos.slice(0, 5)}-${digitos.slice(5)}` : digitos;
});

document.getElementById("calcularFrete").addEventListener("click", () => {
  const cep = cepInput.value.replace(/\D/g, "");
  const mensagem = document.getElementById("mensagemFrete");
  if (cep.length !== 8) {
    mensagem.textContent = "Digite um CEP válido com 8 dígitos para calcular o frete.";
    return;
  }
  const subtotal = subtotalCarrinho();
  if (subtotal >= FRETE_GRATIS_A_PARTIR_DE) {
    freteCalculado = 0;
    mensagem.textContent = "Frete grátis para este pedido (acima de R$ 199).";
  } else {
    freteCalculado = Number(cep[0]) <= 4 ? 19.9 : 29.9;
    mensagem.textContent = `Frete para o CEP ${cepInput.value}: ${formatarPreco(freteCalculado)}.`;
  }
  renderizarCarrinho();
});

// Finalizar pelo WhatsApp
document.getElementById("finalizarWhats").addEventListener("click", () => {
  if (carrinho.length === 0) return;
  const subtotal = subtotalCarrinho();
  const frete = calcularFrete(subtotal) || 0;
  const linhas = carrinho.map((item) => {
    const produto = PRODUTOS.find((p) => p.id === item.id);
    return `• ${item.quantidade}x ${produto.nome} — ${formatarPreco(produto.preco * item.quantidade)}`;
  });
  const cep = cepInput.value.replace(/\D/g, "");
  const texto = [
    "Olá! Quero finalizar meu pedido na Doce Viagem:",
    "",
    ...linhas,
    "",
    `Subtotal: ${formatarPreco(subtotal)}`,
    `Frete: ${frete === 0 ? "Grátis" : formatarPreco(frete)}`,
    `Total: ${formatarPreco(subtotal + frete)}`,
    cep ? `CEP de entrega: ${cepInput.value}` : "",
    "",
    "Pode confirmar o pagamento e o prazo de envio?"
  ].filter(Boolean).join("\n");
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
});

renderizarProdutos();
atualizarContador();
