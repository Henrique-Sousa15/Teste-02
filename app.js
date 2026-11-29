// CONFIGURAÇÃO DO WHATSAPP DA LOJA (Coloque DDI + DDD + Número)
const WHATSAPP_LOJA = "5586998240309";

// 10 PRODUTOS COM FIGURINHAS (EMOJIS)
const produtos = [
    { id: 1, nome: "Perfume Floral Glamour 100ml", preco: 149.90, figurinha: "🌸" },
    { id: 2, nome: "Colônia Amadeirada Intense", preco: 129.90, figurinha: "🪵" },
    { id: 3, nome: "Body Splash Morango Doce", preco: 59.90, figurinha: "🍓" },
    { id: 4, nome: "Hidratante Corporal Vanilla", preco: 45.00, figurinha: "🧴" },
    { id: 5, nome: "Óleo Perfumado de Amêndoas", preco: 64.90, figurinha: "✨" },
    { id: 6, nome: "Kit Sabonetes Artesanais", preco: 35.00, figurinha: "🧼" },
    { id: 7, nome: "Perfume Cítrico Verão 50ml", preco: 89.90, figurinha: "🍋" },
    { id: 8, nome: "Essência Noturna Rose Gold", preco: 179.90, figurinha: "🌹" },
    { id: 9, nome: "Creme para Mãos Lavanda", preco: 29.90, figurinha: "💜" },
    { id: 10, nome: "Kit Presente Elisousa VIP", preco: 210.00, figurinha: "🎁" }
];

let carrinho = [];
let favoritos = [];

// NAVEGAÇÃO ENTRE PÁGINAS
function mudarPagina(paginaId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
    
    document.getElementById(paginaId).classList.add('active');
    document.getElementById('nav-' + paginaId).classList.add('active');

    if (paginaId === 'favoritos') renderizarFavoritos();
    if (paginaId === 'carrinho') renderizarCarrinho();
}

// RENDERIZAR CATÁLOGO
function renderizarCatalogo() {
    const container = document.getElementById('lista-produtos');
    container.innerHTML = produtos.map(prod => {
        const isFav = favoritos.includes(prod.id);
        return `
            <div class="card">
                <button class="fav-btn" onclick="toggleFavorito(${prod.id})">
                    ${isFav ? '❤️' : '🤍'}
                </button>
                <div class="sticker-img">${prod.figurinha}</div>
                <h3>${prod.nome}</h3>
                <div class="price">R$ ${prod.preco.toFixed(2).replace('.', ',')}</div>
                <button class="btn-add" onclick="adicionarCarrinho(${prod.id})">Adicionar ao Carrinho</button>
            </div>
        `;
    }).join('');
}

// SISTEMA DE FAVORITOS
function toggleFavorito(id) {
    if (favoritos.includes(id)) {
        favoritos = favoritos.filter(favId => favId !== id);
    } else {
        favoritos.push(id);
    }
    document.getElementById('count-fav').innerText = favoritos.length;
    renderizarCatalogo();
    renderizarFavoritos();
}

function renderizarFavoritos() {
    const container = document.getElementById('lista-favoritos');
    const prodsFav = produtos.filter(p => favoritos.includes(p.id));

    if (prodsFav.length === 0) {
        container.innerHTML = "<p>Você ainda não adicionou produtos aos favoritos.</p>";
        return;
    }

    container.innerHTML = prodsFav.map(prod => `
        <div class="card">
            <button class="fav-btn" onclick="toggleFavorito(${prod.id})">❤️</button>
            <div class="sticker-img">${prod.figurinha}</div>
            <h3>${prod.nome}</h3>
            <div class="price">R$ ${prod.preco.toFixed(2).replace('.', ',')}</div>
            <button class="btn-add" onclick="adicionarCarrinho(${prod.id})">Adicionar ao Carrinho</button>
        </div>
    `).join('');
}

// SISTEMA DE CARRINHO
function adicionarCarrinho(id) {
    const itemExistente = carrinho.find(item => item.id === id);
    if (itemExistente) {
        itemExistente.qtd++;
    } else {
        const produto = produtos.find(p => p.id === id);
        carrinho.push({ ...produto, qtd: 1 });
    }
    atualizarContadorCarrinho();
    alert("Produto adicionado ao carrinho! 🛍️");
}

function alterarQtd(id, delta) {
    const item = carrinho.find(i => i.id === id);
    if (!item) return;

    item.qtd += delta;
    if (item.qtd <= 0) {
        carrinho = carrinho.filter(i => i.id !== id);
    }
    atualizarContadorCarrinho();
    renderizarCarrinho();
}

function atualizarContadorCarrinho() {
    const totalItens = carrinho.reduce((acc, item) => acc + item.qtd, 0);
    document.getElementById('count-cart').innerText = totalItens;
}

function renderizarCarrinho() {
    const container = document.getElementById('itens-carrinho');
    const totalEl = document.getElementById('valor-total');

    if (carrinho.length === 0) {
        container.innerHTML = "<p>Seu carrinho está vazio.</p>";
        totalEl.innerText = "0,00";
        return;
    }

    let total = 0;
    container.innerHTML = carrinho.map(item => {
        const subtotal = item.preco * item.qtd;
        total += subtotal;
        return `
            <div class="cart-item">
                <div>
                    <strong>${item.figurinha} ${item.nome}</strong><br>
                    <small>R$ ${item.preco.toFixed(2).replace('.', ',')} cada</small>
                </div>
                <div class="cart-controls">
                    <button onclick="alterarQtd(${item.id}, -1)">-</button>
                    <span style="margin: 0 10px;">${item.qtd}</span>
                    <button onclick="alterarQtd(${item.id}, 1)">+</button>
                </div>
            </div>
        `;
    }).join('');

    totalEl.innerText = total.toFixed(2).replace('.', ',');
}

// FINALIZAR PEDIDO, ENVIAR PARA WHATSAPP E IR PARA ENTREGA
function finalizarPedido() {
    if (carrinho.length === 0) {
        alert("Adicione produtos ao carrinho antes de finalizar!");
        return;
    }

    const nome = document.getElementById('cliente-nome').value.trim();
    const endereco = document.getElementById('cliente-endereco').value.trim();

    if (!nome || !endereco) {
        alert("Por favor, preencha seu nome e endereço de entrega.");
        return;
    }

    let textoWhats = `*Novo Pedido - Elisousa Perfumaria* 🌸\n\n`;
    textoWhats += `*Cliente:* ${nome}\n`;
    textoWhats += `*Endereço:* ${endereco}\n\n`;
    textoWhats += `*Itens do Pedido:*\n`;

    let total = 0;
    carrinho.forEach(item => {
        const sub = item.preco * item.qtd;
        total += sub;
        textoWhats += `• ${item.qtd}x ${item.figurinha} ${item.nome} - R$ ${sub.toFixed(2).replace('.', ',')}\n`;
    });

    textoWhats += `\n*Total: R$ ${total.toFixed(2).replace('.', ',')}*`;

    // Abre o WhatsApp em nova aba
    const urlWhats = `https://wa.me{WHATSAPP_LOJA}?text=${encodeURIComponent(textoWhats)}`;
    window.open(urlWhats, '_blank');

    // Atualiza a tela de Confirmação e Entrega
    iniciarTelaEntrega(nome, endereco, total);

    // Limpa o carrinho
    carrinho = [];
    atualizarContadorCarrinho();
    mudarPagina('entrega');
}

function iniciarTelaEntrega(nome, endereco, total) {
    const statusBox = document.getElementById('status-conteudo');
    statusBox.innerHTML = `
        <h2>✅ Pedido Confirmado!</h2>
        <p>Obrigado pela preferência, <strong>${nome}</strong>!</p>
        <p>Endereço de entrega: ${endereco} | Total: <strong>R$ ${total.toFixed(2).replace('.', ',')}</strong></p>
        
        <div class="timeline">
            <div class="step active" id="step-1">
                <div class="step-icon">📝</div>
                <span>Pedido Recebido</span>
            </div>
            <div class="step" id="step-2">
                <div class="step-icon">📦</div>
                <span>Separando Perfumes</span>
            </div>
            <div class="step" id="step-3">
                <div class="step-icon">🛵</div>
                <span>Saindo para Entrega!</span>
            </div>
        </div>
        <p id="msg-status" style="color: var(--primary); font-weight: bold;">Seu pedido foi enviado para o WhatsApp da loja.</p>
    `;

    // Simulação automática de avanço de status para entrega
    setTimeout(() => {
        document.getElementById('step-2').classList.add('active');
        document.getElementById('msg-status').innerText = "Estamos embalando seus produtos com carinho...";
    }, 3000);

    setTimeout(() => {
        document.getElementById('step-3').classList.add('active');
        document.getElementById('msg-status').innerText = "🛵 O entregador acabou de sair com o seu pedido!";
    }, 6000);
}

// INICIALIZAR
renderizarCatalogo();