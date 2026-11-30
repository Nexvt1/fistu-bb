const STORAGE_KEY = 'fistu_bb_state_v1';

const DEFAULT_STATE = {
    userName: 'João',
    fullName: 'JOÃO BOAVENTURA',
    agency: '2251-9',
    account: '23992-5',
    hideValues: true,
    balanceSlide: 0,
    balance: 1420.50,
    cofrinho: 350.00,
    invested: 820.00,
    cardLimit: 2500.00,
    cardBlocked: false,
    showCvv: false,
    coins: 240,
    xp: 60,
    completedModules: ['orcamento'],
    transactions: [
        { id: 1, title: 'Pix Enviado', desc: 'Pix enviado da conta Corrente', amount: -43.85, date: 'Hoje • 13:43', group: 'HOJE', read: false },
        { id: 2, title: 'Pix Recebido', desc: 'Que ótimo! Crédito recebido na sua conta Fistu.', amount: 150.00, date: 'Hoje • 13:42', group: 'HOJE', read: false },
        { id: 3, title: 'Pix Enviado', desc: 'Pix enviado da conta Corrente', amount: -40.18, date: '23 de Novembro • 06:59', group: 'ESTE MÊS', read: false },
        { id: 4, title: 'Pix Enviado', desc: 'Pix enviado da conta Corrente', amount: -119.40, date: '22 de Novembro • 01:02', group: 'ESTE MÊS', read: true },
        { id: 5, title: 'Recompensa Trilha Fistu', desc: 'Módulo Orçamento e Escolhas concluído (+20 FistuCoins)', amount: 5.00, date: '21 de Novembro • 18:57', group: 'ESTE MÊS', read: true }
    ]
};

const SHOPPING_CATALOG = [
    { id: 'uber', name: 'Uber', price: 30, coins: 150, bg: '#F8FAFC', fg: '#0F172A', label: 'Uber', badge: '' },
    { id: 'ps', name: 'PlayStation', price: 60, coins: 300, bg: '#EFF6FF', fg: '#0050C8', label: 'PS Store', badge: '' },
    { id: 'gplay', name: 'Google Play', price: 25, coins: 120, bg: '#F8FAFC', fg: '#16A34A', label: 'Google Play', badge: '' },
    { id: 'xbox', name: 'Xbox', price: 50, coins: 250, bg: '#107C10', fg: '#FFFFFF', label: 'XBOX', badge: 'Lançamento' },
    { id: 'nintendo', name: 'Nintendo', price: 50, coins: 250, bg: '#E60012', fg: '#FFFFFF', label: 'Nintendo', badge: '' },
    { id: 'm365', name: 'Microsoft Office 365', price: 45, coins: 220, bg: '#F8FAFC', fg: '#334155', label: 'Microsoft 365', badge: '' },
    { id: 'roblox', name: 'Roblox', price: 40, coins: 180, bg: '#111827', fg: '#FFFFFF', label: 'ROBLOX', badge: '+25% Robux' },
    { id: 'ff', name: 'Free Fire', price: 20, coins: 100, bg: '#1E293B', fg: '#FACC15', label: 'FREE FIRE', badge: 'Bônus' }
];

const TRAIL_MODULES = [
    { id: 'orcamento', title: '1. Orçamento e Escolhas', desc: 'Organize renda, gastos fixos e metas mensais.', rewardCoins: 20, rewardCash: 5 },
    { id: 'reserva', title: '2. Reserva de Emergência', desc: 'Como montar seu colchão financeiro com liquidez diária.', rewardCoins: 25, rewardCash: 5 },
    { id: 'juros', title: '3. Juros Compostos & CDI', desc: 'Entenda como seu dinheiro trabalha no tempo.', rewardCoins: 30, rewardCash: 5 },
    { id: 'cartoes', title: '4. Uso Inteligente do Cartão', desc: 'Limite, fatura e pontos sem cair no rotativo.', rewardCoins: 35, rewardCash: 5 }
];

let appState = loadState();
let toastTimer = null;

function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return structuredClone(DEFAULT_STATE);
        return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
    } catch {
        return structuredClone(DEFAULT_STATE);
    }
}

function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

function formatBRL(v) {
    return Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function notificar(msg) {
    const el = document.getElementById('bbToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

/* ==========================================================
   RENDERIZAÇÃO GLOBAL
   ========================================================== */
function renderAll() {
    const unread = appState.transactions.filter(t => !t.read).length;
    ['headerNotifBadge', 'menuNotifBadge', 'popoverNotifCount'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.textContent = unread;
            el.style.display = unread > 0 ? 'inline-flex' : 'none';
        }
    });

    const firstName = appState.userName || 'João';
    const acctLine = `Ag. ${appState.agency} • Cc. ${appState.account}`;
    ['headerUserGreeting', 'menuUserGreeting'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = `Olá, ${firstName}`;
    });
    ['headerAccountLine', 'menuAccountLine'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = acctLine;
    });

    const holderEl = document.getElementById('cardHolderName');
    if (holderEl) holderEl.textContent = (appState.fullName || firstName).toUpperCase();

    const slideLabel = document.getElementById('balanceSlideLabel');
    const heroVal = document.getElementById('heroBalanceValue');
    const currentAmount = appState.balanceSlide === 0 ? appState.balance : appState.cofrinho;
    if (slideLabel) slideLabel.textContent = appState.balanceSlide === 0 ? 'Saldo' : 'Cofrinho Fistu';
    if (heroVal) heroVal.textContent = appState.hideValues ? 'R$ ••••••' : formatBRL(currentAmount);

    document.querySelectorAll('.bb-carousel-dots .dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === appState.balanceSlide);
    });

    const eyeIconClass = appState.hideValues ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye';
    ['btnToggleEyeHome', 'btnToggleEyeMeu'].forEach(id => {
        const btn = document.getElementById(id);
        if (btn) btn.innerHTML = `<i class="${eyeIconClass}"></i>`;
    });

    const meuBal = document.getElementById('meuBalanceVal');
    const meuLim = document.getElementById('meuLimitVal');
    const meuCoins = document.getElementById('meuCoinsVal');
    const meuTrail = document.getElementById('meuTrailVal');
    if (meuBal) meuBal.textContent = appState.hideValues ? 'R$ ••••••' : formatBRL(appState.balance);
    if (meuLim) meuLim.textContent = appState.hideValues ? 'R$ ••••••' : formatBRL(appState.cardLimit);
    if (meuCoins) meuCoins.textContent = appState.hideValues ? '••••••' : `${appState.coins} pts`;
    if (meuTrail) meuTrail.textContent = `Iniciante • ${appState.xp} XP`;

    const homeInv = document.getElementById('homeInvestSummary');
    if (homeInv) {
        homeInv.textContent = appState.hideValues
            ? 'Descubra as soluções e produtos que temos pra você!'
            : `Total aplicado: ${formatBRL(appState.invested)} rendendo 100% do CDI.`;
    }

    const cofDesc = document.getElementById('meuCofrinhoDesc');
    if (cofDesc) {
        cofDesc.textContent = appState.hideValues
            ? 'Junte dinheiro de forma simples e segura para atingir suas metas.'
            : `Guardado no Cofrinho: ${formatBRL(appState.cofrinho)}. Toque para movimentar.`;
    }

    const cardInner = document.getElementById('fistuCreditCard');
    const cardStatus = document.getElementById('cardStatusBadge');
    const btnBlock = document.getElementById('btnBlockCard');
    const cvvEl = document.getElementById('cardCvvValue');
    if (cardInner) cardInner.classList.toggle('blocked', appState.cardBlocked);
    if (cardStatus) cardStatus.textContent = appState.cardBlocked ? 'Bloqueado' : 'Ativo';
    if (btnBlock) {
        btnBlock.innerHTML = appState.cardBlocked
            ? '<i class="fa-solid fa-unlock"></i> Desbloquear'
            : '<i class="fa-solid fa-lock"></i> Bloquear';
    }
    if (cvvEl) cvvEl.textContent = appState.showCvv ? '842' : '•••';

    renderShopping();
    renderNotificacoes();
}

function renderShopping() {
    const grid = document.getElementById('shoppingGrid');
    if (!grid) return;
    grid.innerHTML = SHOPPING_CATALOG.map(item => `
        <button class="shop-card" onclick="abrirModalShopping('${item.id}')">
            <div class="shop-thumb" style="background:${item.bg}; color:${item.fg};">
                ${item.badge ? `<span class="shop-badge">${item.badge}</span>` : ''}
                <span>${item.label}</span>
            </div>
            <div class="shop-footer">
                <strong>${item.name}</strong>
                <small>${formatBRL(item.price)} ou ${item.coins} Coins</small>
            </div>
        </button>
    `).join('');
}

function renderNotificacoes() {
    const box = document.getElementById('notifListContainer');
    if (!box) return;
    const q = (document.getElementById('notifSearchInput')?.value || '').trim().toLowerCase();
    const list = appState.transactions.filter(t =>
        !q || t.title.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q)
    );

    const groups = ['HOJE', 'ESTE MÊS'];
    box.innerHTML = groups.map(group => {
        const items = list.filter(t => t.group === group);
        if (!items.length) return '';
        return `
            <div class="notif-group-title">${group}</div>
            ${items.map(t => `
                <div class="notif-item ${t.read ? 'read' : ''}">
                    <i class="fa-regular fa-circle-exclamation fa-solid fa-circle-info"></i>
                    <div>
                        <strong>${t.title}</strong>
                        <p>${t.desc} (${formatBRL(Math.abs(t.amount))})</p>
                        <time>${t.date}</time>
                    </div>
                </div>
            `).join('')}
        `;
    }).join('') || '<p style="padding:24px;text-align:center;color:#64748B;">Nenhuma notificação encontrada.</p>';
}

/* ==========================================================
   NAVEGAÇÃO, POPOVER & PRIVACIDADE
   ========================================================== */
function irParaAba(tab) {
    const map = { inicio: 'tabInicio', meu: 'tabMeuFistu', shopping: 'tabShopping', menu: 'tabMenu' };
    Object.values(map).forEach(id => document.getElementById(id)?.classList.remove('active'));
    document.getElementById(map[tab] || 'tabInicio')?.classList.add('active');

    document.querySelectorAll('.nav-pill-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
}

function togglePopoverAvatar() {
    document.getElementById('avatarPopover')?.classList.toggle('open');
    document.getElementById('avatarPopoverBackdrop')?.classList.toggle('open');
}

function fecharPopoverAvatar() {
    document.getElementById('avatarPopover')?.classList.remove('open');
    document.getElementById('avatarPopoverBackdrop')?.classList.remove('open');
}

function togglePrivacidade() {
    appState.hideValues = !appState.hideValues;
    saveState();
    renderAll();
}

function trocarSlideSaldo(idx) {
    appState.balanceSlide = idx;
    saveState();
    renderAll();
}

function abrirNotificacoes() {
    document.getElementById('screenNotificacoes')?.classList.add('open');
}

function fecharNotificacoes() {
    document.getElementById('screenNotificacoes')?.classList.remove('open');
}

function marcarTodasLidas() {
    appState.transactions.forEach(t => { t.read = true; });
    saveState();
    renderAll();
    notificar('Todas as notificações foram marcadas como lidas.');
}

function alternarConta() {
    if (appState.account === '23992-5') {
        appState.account = '88410-1';
        appState.agency = '0001-0';
    } else {
        appState.account = '23992-5';
        appState.agency = '2251-9';
    }
    saveState();
    renderAll();
    notificar(`Conta alternada para Cc. ${appState.account}.`);
}

/* ==========================================================
   CARTÃO VERDE INTERATIVO
   ========================================================== */
function virarCartao() {
    document.getElementById('fistuCreditCard')?.classList.toggle('flipped');
}

function copiarNumeroCartao() {
    navigator.clipboard?.writeText('1234 5678 9123 4567').catch(() => {});
    notificar('Número do cartão copiado!');
}

function toggleBloqueioCartao() {
    appState.cardBlocked = !appState.cardBlocked;
    saveState();
    renderAll();
    notificar(appState.cardBlocked ? 'Cartão bloqueado temporariamente.' : 'Cartão desbloqueado para uso.');
}

function toggleCvvCartao() {
    appState.showCvv = !appState.showCvv;
    const card = document.getElementById('fistuCreditCard');
    if (appState.showCvv && card && !card.classList.contains('flipped')) {
        card.classList.add('flipped');
    }
    saveState();
    renderAll();
}

/* ==========================================================
   MODAIS FUNCIONAIS (BOTTOM SHEET)
   ========================================================== */
function abrirModal(titulo, html) {
    document.getElementById('sheetModalTitle').textContent = titulo;
    document.getElementById('sheetModalContent').innerHTML = html;
    document.getElementById('sheetModalOverlay').classList.add('open');
}

function fecharModal() {
    document.getElementById('sheetModalOverlay').classList.remove('open');
}

function fecharModalSeFundo(e) {
    if (e.target.id === 'sheetModalOverlay') fecharModal();
}

function preencherChavePix(chave) {
    const inp = document.getElementById('homePixKeyInput');
    if (inp) inp.value = chave;
    abrirModalPix(chave);
}

function iniciarPixDaHome() {
    const chave = document.getElementById('homePixKeyInput')?.value.trim() || '';
    abrirModalPix(chave);
}

function copiarChavePropria() {
    const chave = `${appState.userName.toLowerCase()}@fistu.com`;
    navigator.clipboard?.writeText(chave).catch(() => {});
    notificar(`Chave Pix copiada: ${chave}`);
}

function abrirModalPix(chaveInicial = '') {
    abrirModal('Fazer Pix', `
        <div class="modal-field">
            <label>Chave Pix (CPF, e-mail, celular ou aleatória)</label>
            <input type="text" id="pixKeyModal" value="${chaveInicial}" placeholder="Ex: nome@fistu.com">
        </div>
        <div class="modal-field">
            <label>Valor (Saldo disponível: ${formatBRL(appState.balance)})</label>
            <input type="number" id="pixValueModal" min="1" step="0.01" placeholder="50.00">
        </div>
        <button class="btn-primary-full" onclick="confirmarPix()">Enviar Pix agora</button>
    `);
}

function confirmarPix() {
    const key = document.getElementById('pixKeyModal')?.value.trim();
    const val = parseFloat(document.getElementById('pixValueModal')?.value);
    if (!key || isNaN(val) || val <= 0) return notificar('Informe uma chave e valor válidos.');
    if (val > appState.balance) return notificar('Saldo insuficiente para este Pix.');

    appState.balance = +(appState.balance - val).toFixed(2);
    const now = new Date();
    const hhmm = now.toTimeString().slice(0, 5);
    appState.transactions.unshift({
        id: Date.now(),
        title: 'Pix Enviado',
        desc: `Para ${key}`,
        amount: -val,
        date: `Hoje • ${hhmm}`,
        group: 'HOJE',
        read: false
    });
    saveState();
    renderAll();
    fecharModal();
    notificar(`Pix de ${formatBRL(val)} enviado para ${key}!`);
}

function abrirModalDeposito() {
    abrirModal('Depositar / Receber Pix', `
        <div class="modal-field">
            <label>Valor para adicionar na conta</label>
            <input type="number" id="depValueModal" min="1" step="0.01" value="100">
        </div>
        <button class="btn-primary-full" onclick="confirmarDeposito()">Confirmar depósito</button>
    `);
}

function confirmarDeposito() {
    const val = parseFloat(document.getElementById('depValueModal')?.value);
    if (isNaN(val) || val <= 0) return notificar('Informe um valor válido.');
    appState.balance = +(appState.balance + val).toFixed(2);
    const hhmm = new Date().toTimeString().slice(0, 5);
    appState.transactions.unshift({
        id: Date.now(),
        title: 'Pix Recebido',
        desc: 'Depósito instantâneo na conta Fistu',
        amount: val,
        date: `Hoje • ${hhmm}`,
        group: 'HOJE',
        read: false
    });
    saveState();
    renderAll();
    fecharModal();
    notificar(`Depósito de ${formatBRL(val)} confirmado!`);
}

function abrirModalExtrato() {
    const rows = appState.transactions.map(t => `
        <div class="tx-row">
            <div>
                <strong>${t.title}</strong>
                <small>${t.desc} • ${t.date}</small>
            </div>
            <span class="tx-val ${t.amount >= 0 ? 'in' : 'out'}">
                ${t.amount >= 0 ? '+' : '-'} ${formatBRL(Math.abs(t.amount))}
            </span>
        </div>
    `).join('');
    abrirModal('Extrato da Conta', `<div class="tx-list">${rows}</div>`);
}

function abrirModalCofrinho() {
    abrirModal('Cofrinho Fistu (100% CDI)', `
        <p style="font-size:0.86rem;color:#64748B;margin-bottom:14px;">
            Guardado atualmente: <strong style="color:#18222F;">${formatBRL(appState.cofrinho)}</strong><br>
            Saldo em conta: <strong style="color:#18222F;">${formatBRL(appState.balance)}</strong>
        </p>
        <div class="modal-field">
            <label>Valor para guardar ou resgatar</label>
            <input type="number" id="cofrinhoValInput" min="1" step="0.01" value="50">
        </div>
        <button class="btn-primary-full" onclick="movimentarCofrinho('guardar')">Guardar no Cofrinho</button>
        <button class="btn-secondary-full" onclick="movimentarCofrinho('resgatar')">Resgatar para Conta</button>
    `);
}

function movimentarCofrinho(tipo) {
    const val = parseFloat(document.getElementById('cofrinhoValInput')?.value);
    if (isNaN(val) || val <= 0) return notificar('Informe um valor válido.');
    if (tipo === 'guardar') {
        if (val > appState.balance) return notificar('Saldo insuficiente na conta.');
        appState.balance = +(appState.balance - val).toFixed(2);
        appState.cofrinho = +(appState.cofrinho + val).toFixed(2);
        notificar(`${formatBRL(val)} guardado no Cofrinho Fistu!`);
    } else {
        if (val > appState.cofrinho) return notificar('Saldo insuficiente no Cofrinho.');
        appState.cofrinho = +(appState.cofrinho - val).toFixed(2);
        appState.balance = +(appState.balance + val).toFixed(2);
        notificar(`${formatBRL(val)} resgatado para a conta!`);
    }
    saveState();
    renderAll();
    fecharModal();
}

function abrirModalInvestimentos() {
    abrirModal('Investimentos Fistu', `
        <p style="font-size:0.86rem;color:#64748B;margin-bottom:14px;">
            Patrimônio investido: <strong style="color:#1B5E3B;">${formatBRL(appState.invested)}</strong> (CDB Liquidez Diária 100% CDI).
        </p>
        <div class="modal-field">
            <label>Novo aporte (Saldo: ${formatBRL(appState.balance)})</label>
            <input type="number" id="investValInput" min="10" step="10" value="100">
        </div>
        <button class="btn-primary-full" onclick="confirmarAporte()">Aplicar no CDB 100% CDI</button>
    `);
}

function confirmarAporte() {
    const val = parseFloat(document.getElementById('investValInput')?.value);
    if (isNaN(val) || val <= 0) return notificar('Informe um valor válido.');
    if (val > appState.balance) return notificar('Saldo insuficiente.');
    appState.balance = +(appState.balance - val).toFixed(2);
    appState.invested = +(appState.invested + val).toFixed(2);
    appState.transactions.unshift({
        id: Date.now(),
        title: 'Aporte CDB Fistu',
        desc: 'CDB Liquidez Diária 100% CDI',
        amount: -val,
        date: `Hoje • ${new Date().toTimeString().slice(0, 5)}`,
        group: 'HOJE',
        read: false
    });
    saveState();
    renderAll();
    fecharModal();
    notificar(`Aporte de ${formatBRL(val)} aplicado com sucesso!`);
}

function abrirModalShopping(id) {
    const item = SHOPPING_CATALOG.find(i => i.id === id);
    if (!item) return;
    abrirModal(`Shopping • ${item.name}`, `
        <p style="font-size:0.86rem;color:#64748B;margin-bottom:14px;">
            Gift Card <strong>${item.name}</strong> com entrega imediata.<br>
            Preço: <strong>${formatBRL(item.price)}</strong> ou <strong>${item.coins} FistuCoins</strong>.
        </p>
        <button class="btn-primary-full" onclick="comprarGiftCard('${item.id}', 'saldo')">Pagar com Saldo (${formatBRL(item.price)})</button>
        <button class="btn-secondary-full" onclick="comprarGiftCard('${item.id}', 'coins')">Resgatar com ${item.coins} FistuCoins</button>
    `);
}

function comprarGiftCard(id, metodo) {
    const item = SHOPPING_CATALOG.find(i => i.id === id);
    if (!item) return;
    if (metodo === 'saldo') {
        if (item.price > appState.balance) return notificar('Saldo insuficiente.');
        appState.balance = +(appState.balance - item.price).toFixed(2);
        appState.transactions.unshift({
            id: Date.now(),
            title: `Shopping • ${item.name}`,
            desc: 'Gift Card digital resgatado',
            amount: -item.price,
            date: `Hoje • ${new Date().toTimeString().slice(0, 5)}`,
            group: 'HOJE',
            read: false
        });
    } else {
        if (item.coins > appState.coins) return notificar('FistuCoins insuficientes.');
        appState.coins -= item.coins;
    }
    saveState();
    renderAll();
    fecharModal();
    notificar(`Código ${item.name} resgatado com sucesso!`);
}

function abrirModalTrilha() {
    const cards = TRAIL_MODULES.map(m => {
        const done = appState.completedModules.includes(m.id);
        return `
            <div class="trail-module-card">
                <div>
                    <strong>${m.title}</strong>
                    <small>${m.desc} (+${m.rewardCoins} Coins • +${formatBRL(m.rewardCash)})</small>
                </div>
                <button class="${done ? 'btn-pix-send' : 'btn-bb-yellow'}" style="padding:8px 12px;"
                    onclick="concluirModuloTrilha('${m.id}')" ${done ? 'disabled' : ''}>
                    ${done ? 'Concluído' : 'Concluir'}
                </button>
            </div>
        `;
    }).join('');
    abrirModal(`Trilha Educativa (${appState.xp} XP)`, cards);
}

function concluirModuloTrilha(id) {
    const mod = TRAIL_MODULES.find(m => m.id === id);
    if (!mod || appState.completedModules.includes(id)) return;
    appState.completedModules.push(id);
    appState.coins += mod.rewardCoins;
    appState.xp += 40;
    appState.balance = +(appState.balance + mod.rewardCash).toFixed(2);
    appState.transactions.unshift({
        id: Date.now(),
        title: 'Recompensa Trilha Fistu',
        desc: `${mod.title} (+${mod.rewardCoins} Coins)`,
        amount: mod.rewardCash,
        date: `Hoje • ${new Date().toTimeString().slice(0, 5)}`,
        group: 'HOJE',
        read: false
    });
    saveState();
    renderAll();
    abrirModalTrilha();
    notificar(`Módulo concluído! +${mod.rewardCoins} FistuCoins e +${formatBRL(mod.rewardCash)}.`);
}

function abrirModalPreferencias() {
    abrirModal('Preferências da Conta', `
        <div class="modal-field">
            <label>Primeiro nome (saudação)</label>
            <input type="text" id="prefFirstName" value="${appState.userName}">
        </div>
        <div class="modal-field">
            <label>Nome impresso no cartão</label>
            <input type="text" id="prefFullName" value="${appState.fullName}">
        </div>
        <button class="btn-primary-full" onclick="salvarPreferencias()">Salvar alterações</button>
    `);
}

function salvarPreferencias() {
    const fn = document.getElementById('prefFirstName')?.value.trim();
    const full = document.getElementById('prefFullName')?.value.trim();
    if (fn) appState.userName = fn;
    if (full) appState.fullName = full;
    saveState();
    renderAll();
    fecharModal();
    notificar('Preferências atualizadas!');
}

function abrirBuscaGlobal() {
    abrirModal('Pesquisar no Fistu', `
        <div class="modal-field">
            <label>Atalhos rápidos</label>
            <input type="text" id="globalSearchInp" placeholder="Ex: Pix, Cartão, Cofrinho, Shopping, Trilha..." oninput="filtrarBuscaGlobal()">
        </div>
        <div id="globalSearchResults" class="tx-list"></div>
    `);
    filtrarBuscaGlobal();
}

function filtrarBuscaGlobal() {
    const q = (document.getElementById('globalSearchInp')?.value || '').toLowerCase();
    const items = [
        { label: 'Fazer Pix', fn: 'abrirModalPix()' },
        { label: 'Extrato da Conta', fn: 'abrirModalExtrato()' },
        { label: 'Cofrinho Fistu', fn: 'abrirModalCofrinho()' },
        { label: 'Investimentos 100% CDI', fn: 'abrirModalInvestimentos()' },
        { label: 'Shopping Fistu (Gift Cards)', fn: "fecharModal(); irParaAba('shopping')" },
        { label: 'Trilha Educativa', fn: 'abrirModalTrilha()' },
        { label: 'Notificações', fn: 'fecharModal(); abrirNotificacoes()' }
    ].filter(i => !q || i.label.toLowerCase().includes(q));

    const box = document.getElementById('globalSearchResults');
    if (box) {
        box.innerHTML = items.map(i => `
            <button class="tx-row" style="width:100%;cursor:pointer;text-align:left;" onclick="${i.fn}">
                <strong>${i.label}</strong>
                <i class="fa-solid fa-chevron-right" style="color:#94A3B8;"></i>
            </button>
        `).join('');
    }
}

function abrirAssistente() {
    abrirModal('Atendimento Fistu', `
        <p style="font-size:0.86rem;color:#475569;margin-bottom:14px;">
            Olá, <strong>${appState.userName}</strong>! Como posso ajudar hoje?
        </p>
        <button class="btn-primary-full" onclick="abrirModalPix()">Quero fazer um Pix</button>
        <button class="btn-secondary-full" onclick="abrirModalCofrinho()">Guardar dinheiro no Cofrinho</button>
        <button class="btn-secondary-full" onclick="abrirModalTrilha()">Ganhar FistuCoins na Trilha</button>
    `);
}

/* ==========================================================
   BOTÃO VOLTAR NATIVO DO ANDROID (APK WEBVIEW)
   ========================================================== */
window.handleAndroidBack = function () {
    const modal = document.getElementById('sheetModalOverlay');
    if (modal && modal.classList.contains('open')) {
        fecharModal();
        return 'handled';
    }
    const pop = document.getElementById('avatarPopover');
    if (pop && pop.classList.contains('open')) {
        fecharPopoverAvatar();
        return 'handled';
    }
    const notif = document.getElementById('screenNotificacoes');
    if (notif && notif.classList.contains('open')) {
        fecharNotificacoes();
        return 'handled';
    }
    const tabInicio = document.getElementById('tabInicio');
    if (tabInicio && !tabInicio.classList.contains('active')) {
        irParaAba('inicio');
        return 'handled';
    }
    return 'exit';
};

document.addEventListener('DOMContentLoaded', renderAll);
