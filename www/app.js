const STORAGE_KEY = 'fistu_bb_state_v2';

const DEFAULT_STATE = {
    loggedIn: false,
    userName: 'João',
    fullName: 'João S T Boaventura',
    avatarDataUrl: '',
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
    streak: 1,
    hearts: 5,
    selectedEduLevel: 0,
    completedStages: ['ini-1'],
    dailyMissionDone: false,
    transactions: [
        { id: 1, title: 'Pix Enviado', desc: 'Pix enviado da conta Corrente', amount: -43.85, date: 'Hoje • 13:43', group: 'HOJE', read: false, isPix: true },
        { id: 2, title: 'Pix Recebido', desc: 'Que ótimo! Crédito recebido na sua conta Fistu.', amount: 150.00, date: 'Hoje • 13:42', group: 'HOJE', read: false, isPix: true },
        { id: 3, title: 'Pix Enviado', desc: 'Pix enviado da conta Corrente', amount: -40.18, date: '23 de Novembro • 06:59', group: 'ESTE MÊS', read: false, isPix: true },
        { id: 4, title: 'Pix Enviado', desc: 'Pix enviado da conta Corrente', amount: -119.40, date: '22 de Novembro • 01:02', group: 'ESTE MÊS', read: true, isPix: true },
        { id: 5, title: 'Recompensa Trilha Fistu', desc: 'Orçamento e escolhas concluído (+20 FistuCoins)', amount: 5.00, date: '21 de Novembro • 18:57', group: 'ESTE MÊS', read: true, isPix: false }
    ]
};

const EDU_LEVELS = [
    {
        short: 'Iniciante',
        section: 'SEÇÃO 1, UNIDADE 1',
        unit: 'Orçamento e escolhas',
        stages: [
            { id: 'ini-1', title: '1. Orçamento e Escolhas', desc: 'Organize renda, custos fixos e metas mensais.', q: 'Qual é o primeiro passo de um bom orçamento pessoal?', opts: ['Mapear receitas e despesas fixas', 'Gastar o limite do cartão primeiro', 'Ignorar pequenos gastos diários'], ans: 0 },
            { id: 'ini-2', title: '2. Reserva de Emergência', desc: 'Colchão financeiro com liquidez diária.', q: 'Onde deve ficar a reserva de emergência?', opts: ['Ações de alta volatilidade', 'Renda fixa com liquidez diária (ex: CDB 100% CDI)', 'Dinheiro parado sem controle'], ans: 1 },
            { id: 'ini-3', title: '3. Uso Inteligente do Pix', desc: 'Segurança, limites e agilidade no dia a dia.', q: 'Qual prática aumenta a segurança ao usar Pix?', opts: ['Compartilhar senha do app', 'Ajustar limites noturnos e conferir o destinatário', 'Clicar em links desconhecidos'], ans: 1 }
        ]
    },
    {
        short: 'Interm.',
        section: 'SEÇÃO 2, UNIDADE 1',
        unit: 'Juros compostos e Renda Fixa',
        stages: [
            { id: 'int-1', title: '1. Poder dos Juros Compostos', desc: 'O efeito bola de neve no longo prazo.', q: 'Nos juros compostos, o rendimento incide sobre:', opts: ['Apenas o valor inicial', 'O valor inicial + juros acumulados', 'Somente taxas bancárias'], ans: 1 },
            { id: 'int-2', title: '2. CDI, Selic e Liquidez', desc: 'Como funciona o CDB 100% CDI.', q: 'O que significa liquidez diária em um CDB?', opts: ['Só pode resgatar após 5 anos', 'Pode resgatar o dinheiro em qualquer dia útil', 'Não paga rendimento'], ans: 1 },
            { id: 'int-3', title: '3. Inflação e Poder de Compra', desc: 'Protegendo seu dinheiro da desvalorização.', q: 'Se a inflação sobe mais que seu rendimento, seu poder de compra:', opts: ['Aumenta', 'Fica igual', 'Diminui'], ans: 2 }
        ]
    },
    {
        short: 'Analista',
        section: 'SEÇÃO 3, UNIDADE 1',
        unit: 'Diversificação e Carteira',
        stages: [
            { id: 'ana-1', title: '1. Diversificação de Risco', desc: 'Equilibrando segurança e retorno.', q: 'Por que diversificar investimentos?', opts: ['Para reduzir o risco concentrado em um único ativo', 'Para pagar mais tarifas', 'Para complicar o extrato'], ans: 0 },
            { id: 'ana-2', title: '2. Fundos de Investimento', desc: 'Gestão profissional e taxas.', q: 'O que é a taxa de administração em um fundo?', opts: ['Prêmio mensal garantido', 'Custo anual pago pela gestão do fundo', 'Imposto sobre Pix'], ans: 1 },
            { id: 'ana-3', title: '3. Perfil de Investidor', desc: 'Conservador, moderado e arrojado.', q: 'Um investidor conservador prioriza:', opts: ['Preservação de capital e baixa volatilidade', 'Risco máximo diário', 'Endividamento no rotativo'], ans: 0 }
        ]
    },
    {
        short: 'Sênior',
        section: 'SEÇÃO 4, UNIDADE 1',
        unit: 'Independência Financeira',
        stages: [
            { id: 'sen-1', title: '1. Renda Passiva Sustentável', desc: 'Fazendo o patrimônio gerar fluxo mensal.', q: 'Renda passiva é aquela gerada:', opts: ['Apenas por horas extras', 'Por ativos e investimentos sem trabalho ativo direto', 'Por empréstimo rotativo'], ans: 1 },
            { id: 'sen-2', title: '2. Rebalanceamento de Carteira', desc: 'Mantendo seus percentuais-alvo.', q: 'Rebalancear a carteira periodicamente ajuda a:', opts: ['Manter o risco alinhado aos seus objetivos', 'Zerar o saldo da conta', 'Aumentar dívidas'], ans: 0 },
            { id: 'sen-3', title: '3. Planejamento de Longo Prazo', desc: 'Aposentadoria e sucessão.', q: 'Quanto antes você começa a investir para o longo prazo:', opts: ['Menor o efeito dos juros compostos', 'Maior o efeito dos juros compostos a seu favor', 'Não faz diferença'], ans: 1 }
        ]
    }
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

function formatNumBR(v) {
    return Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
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
   LOGIN / LOGOUT
   ========================================================== */
function entrarNaConta() {
    appState.loggedIn = true;
    saveState();
    document.getElementById('screenLogin')?.classList.add('hidden');
}

function sairDaConta() {
    appState.loggedIn = false;
    saveState();
    fecharTodasSubTelas();
    document.getElementById('screenLogin')?.classList.remove('hidden');
    notificar('Você saiu da conta com segurança.');
}

/* ==========================================================
   RENDERIZAÇÃO GLOBAL
   ========================================================== */
function renderAll() {
    const loginEl = document.getElementById('screenLogin');
    if (loginEl) loginEl.classList.toggle('hidden', !!appState.loggedIn);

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

    const loginName = document.getElementById('loginUserName');
    const loginMask = document.getElementById('loginAccountMasked');
    if (loginName) loginName.textContent = firstName;
    if (loginMask) loginMask.textContent = `Ag. ***${appState.agency.slice(-3)} • Cc. ****${appState.account.slice(-3)}`;

    const avatarSrc = appState.avatarDataUrl || 'assets/logo_icon_white.png';
    document.querySelectorAll('.user-avatar-img').forEach(img => {
        img.src = avatarSrc;
        img.classList.toggle('custom-photo', !!appState.avatarDataUrl);
    });

    const holderEl = document.getElementById('cardHolderName');
    if (holderEl) holderEl.textContent = (appState.fullName || firstName).toUpperCase();

    const editFirst = document.getElementById('editProfileFirstName');
    const editFull = document.getElementById('editProfileFullName');
    if (editFirst) editFirst.textContent = firstName;
    if (editFull) editFull.textContent = appState.fullName;

    const slideLabel = document.getElementById('balanceSlideLabel');
    const heroVal = document.getElementById('heroBalanceValue');
    const currentAmount = appState.balanceSlide === 0 ? appState.balance : appState.cofrinho;
    if (slideLabel) slideLabel.textContent = appState.balanceSlide === 0 ? 'Saldo' : 'Cofrinho Fistu';
    if (heroVal) heroVal.textContent = appState.hideValues ? 'R$ ••••••' : formatBRL(currentAmount);

    document.querySelectorAll('.bb-carousel-dots .dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === appState.balanceSlide);
    });

    const eyeIconClass = appState.hideValues ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye';
    ['btnToggleEyeHome', 'btnToggleEyeMeu', 'btnToggleEyeInv'].forEach(id => {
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
    if (meuTrail) meuTrail.textContent = `${EDU_LEVELS[appState.selectedEduLevel].short} • ${appState.xp} XP`;

    const homeInv = document.getElementById('homeInvestSummary');
    if (homeInv) {
        homeInv.textContent = appState.hideValues
            ? 'Descubra as soluções e produtos que temos pra você!'
            : `Total aplicado: ${formatBRL(appState.invested)} rendendo 100% do CDI.`;
    }

    const invDonut = document.getElementById('invDonutTotal');
    const invCdb = document.getElementById('invRowCdb');
    const invTotal = document.getElementById('invRowTotal');
    const invCof = document.getElementById('invCofrinhoSub');
    if (invDonut) invDonut.textContent = appState.hideValues ? 'R$ ••••••' : formatBRL(appState.invested);
    if (invCdb) invCdb.textContent = appState.hideValues ? '••••' : formatNumBR(appState.invested);
    if (invTotal) invTotal.textContent = appState.hideValues ? '••••' : formatNumBR(appState.invested);
    if (invCof) invCof.textContent = appState.hideValues ? 'Aplique em suas metas pessoais.' : `Guardado: ${formatBRL(appState.cofrinho)}`;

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

    renderEducacao();
    renderPixHistory();
    renderNotificacoes();
}

/* ==========================================================
   ABA EDUCAÇÃO FINANCEIRA (TRILHA FISTU COMPLETA)
   ========================================================== */
function renderEducacao() {
    const totalStages = EDU_LEVELS.reduce((acc, l) => acc + l.stages.length, 0);
    const doneCount = appState.completedStages.length;
    const lvl = EDU_LEVELS[appState.selectedEduLevel] || EDU_LEVELS[0];

    const sub = document.getElementById('eduHeroSub');
    if (sub) sub.textContent = `Nível ${lvl.short} • ${doneCount}/${totalStages} etapas concluídas`;

    document.getElementById('eduXpVal').textContent = appState.xp;
    document.getElementById('eduStreakVal').textContent = appState.streak;
    document.getElementById('eduCoinsVal').textContent = appState.coins;
    document.getElementById('eduHeartsVal').textContent = appState.hearts;

    const tabs = document.getElementById('eduLevelTabs');
    if (tabs) {
        tabs.innerHTML = EDU_LEVELS.map((l, idx) => `
            <button class="edu-level-btn ${idx === appState.selectedEduLevel ? 'active' : ''}" onclick="selecionarNivelEdu(${idx})">${l.short}</button>
        `).join('');
    }

    const mText = document.getElementById('eduMissionText');
    const mTag = document.getElementById('eduMissionTag');
    if (mText) {
        mText.innerHTML = appState.dailyMissionDone
            ? 'Missão diária: <strong>1/1</strong> concluída hoje.'
            : 'Missão diária: <strong>0/1</strong> concluída hoje.';
    }
    if (mTag) {
        mTag.textContent = appState.dailyMissionDone ? 'CONCLUÍDA' : 'DISPONÍVEL';
        mTag.classList.toggle('done', appState.dailyMissionDone);
    }

    document.getElementById('eduUnitSection').textContent = lvl.section;
    document.getElementById('eduUnitTitle').textContent = lvl.unit;

    const list = document.getElementById('eduStagesList');
    if (list) {
        list.innerHTML = lvl.stages.map((st, idx) => {
            const done = appState.completedStages.includes(st.id);
            return `
                <div class="edu-stage-card ${done ? 'done' : ''}">
                    <div class="edu-stage-node">${done ? '<i class="fa-solid fa-check"></i>' : (idx + 1)}</div>
                    <div class="edu-stage-copy">
                        <strong>${st.title}</strong>
                        <small>${st.desc}</small>
                    </div>
                    <button class="${done ? 'btn-pix-send' : 'btn-bb-yellow'}" style="padding:8px 12px;" onclick="abrirQuizEtapa('${st.id}')">
                        ${done ? 'Revisar' : 'Iniciar'}
                    </button>
                </div>
            `;
        }).join('');
    }
}

function selecionarNivelEdu(idx) {
    appState.selectedEduLevel = idx;
    saveState();
    renderEducacao();
}

function abrirQuizEtapa(stageId) {
    let stage = null;
    for (const lvl of EDU_LEVELS) {
        const found = lvl.stages.find(s => s.id === stageId);
        if (found) { stage = found; break; }
    }
    if (!stage) return;

    const optsHtml = stage.opts.map((opt, idx) => `
        <button class="btn-secondary-full" style="text-align:left;padding:12px 14px;" onclick="responderQuiz('${stage.id}', ${idx})">${opt}</button>
    `).join('');

    abrirModal(stage.title, `
        <p style="font-size:0.9rem;font-weight:700;color:#18222F;margin-bottom:14px;">${stage.q}</p>
        ${optsHtml}
    `);
}

function responderQuiz(stageId, escolhaIdx) {
    let stage = null;
    for (const lvl of EDU_LEVELS) {
        const found = lvl.stages.find(s => s.id === stageId);
        if (found) { stage = found; break; }
    }
    if (!stage) return;

    if (escolhaIdx !== stage.ans) {
        appState.hearts = Math.max(1, appState.hearts - 1);
        saveState();
        renderAll();
        return notificar('Resposta incorreta! Tente novamente (-1 vida).');
    }

    const alreadyDone = appState.completedStages.includes(stage.id);
    if (!alreadyDone) {
        appState.completedStages.push(stage.id);
        appState.coins += 20;
        appState.xp += 40;
        appState.balance = +(appState.balance + 5).toFixed(2);
        appState.dailyMissionDone = true;
        appState.transactions.unshift({
            id: Date.now(),
            title: 'Recompensa Trilha Fistu',
            desc: `${stage.title} (+20 FistuCoins)`,
            amount: 5.00,
            date: `Hoje • ${new Date().toTimeString().slice(0, 5)}`,
            group: 'HOJE',
            read: false,
            isPix: false
        });
        saveState();
        renderAll();
        fecharModal();
        notificar('Etapa concluída! +20 FistuCoins e +R$ 5,00 na conta.');
    } else {
        fecharModal();
        notificar('Revisão concluída com sucesso!');
    }
}

function resgatarCoinsEmSaldo() {
    if (appState.coins < 100) return notificar('Acumule pelo menos 100 FistuCoins para converter.');
    appState.coins -= 100;
    appState.balance = +(appState.balance + 10).toFixed(2);
    appState.transactions.unshift({
        id: Date.now(),
        title: 'Resgate FistuCoins',
        desc: '100 FistuCoins convertidos em saldo',
        amount: 10.00,
        date: `Hoje • ${new Date().toTimeString().slice(0, 5)}`,
        group: 'HOJE',
        read: false,
        isPix: false
    });
    saveState();
    renderAll();
    notificar('100 FistuCoins convertidos em +R$ 10,00 na conta!');
}

/* ==========================================================
   ÁREA PIX DEDICADA
   ========================================================== */
function abrirTelaPix() {
    document.getElementById('screenPix')?.classList.add('open');
}

function fecharTelaPix() {
    document.getElementById('screenPix')?.classList.remove('open');
}

function renderPixHistory() {
    const box = document.getElementById('pixHistoryList');
    if (!box) return;
    const pixList = appState.transactions.filter(t => t.isPix);
    box.innerHTML = pixList.map(t => `
        <div class="tx-row">
            <div>
                <strong>${t.title}</strong>
                <small>${t.desc} • ${t.date}</small>
            </div>
            <span class="tx-val ${t.amount >= 0 ? 'in' : 'out'}">
                ${t.amount >= 0 ? '+' : '-'} ${formatBRL(Math.abs(t.amount))}
            </span>
        </div>
    `).join('') || '<p style="font-size:0.84rem;color:#64748B;">Nenhuma movimentação Pix ainda.</p>';
}

function preencherChavePix(chave) {
    const inp = document.getElementById('pixTabKeyInput');
    if (inp) inp.value = chave;
    abrirModalPix(chave);
}

function iniciarPixDaAba() {
    const chave = document.getElementById('pixTabKeyInput')?.value.trim() || '';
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
    const hhmm = new Date().toTimeString().slice(0, 5);
    appState.transactions.unshift({
        id: Date.now(),
        title: 'Pix Enviado',
        desc: `Para ${key}`,
        amount: -val,
        date: `Hoje • ${hhmm}`,
        group: 'HOJE',
        read: false,
        isPix: true
    });
    saveState();
    renderAll();
    fecharModal();
    notificar(`Pix de ${formatBRL(val)} enviado para ${key}!`);
}

/* ==========================================================
   INVESTIMENTOS (SUB-TELA ESTILO BB)
   ========================================================== */
function abrirTelaInvestimentos() {
    document.getElementById('screenInvestimentos')?.classList.add('open');
}

function fecharTelaInvestimentos() {
    document.getElementById('screenInvestimentos')?.classList.remove('open');
}

function trocarSubTabInvest(tab) {
    document.getElementById('invTabCarteira')?.classList.toggle('active', tab === 'carteira');
    document.getElementById('invTabAssessoria')?.classList.toggle('active', tab === 'assessoria');
    document.getElementById('invContentCarteira')?.classList.toggle('active', tab === 'carteira');
    document.getElementById('invContentAssessoria')?.classList.toggle('active', tab === 'assessoria');
}

function abrirModalInvestimentos() {
    abrirModal('Aplicar em CDB 100% CDI', `
        <p style="font-size:0.86rem;color:#64748B;margin-bottom:14px;">
            Patrimônio investido: <strong style="color:#1B5E3B;">${formatBRL(appState.invested)}</strong><br>
            Saldo em conta: <strong style="color:#18222F;">${formatBRL(appState.balance)}</strong>
        </p>
        <div class="modal-field">
            <label>Valor da aplicação</label>
            <input type="number" id="investValInput" min="10" step="10" value="100">
        </div>
        <button class="btn-primary-full" onclick="confirmarAporte()">Confirmar aplicação</button>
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
        read: false,
        isPix: false
    });
    saveState();
    renderAll();
    fecharModal();
    notificar(`Aporte de ${formatBRL(val)} aplicado com sucesso!`);
}

/* ==========================================================
   PERFIL & EDITAR PERFIL (IGUAL PRINTS 1 E 5 DO BB)
   ========================================================== */
function abrirSheetPerfil() {
    const avatarSrc = appState.avatarDataUrl || 'assets/logo_icon_white.png';
    abrirModal('', `
        <div class="profile-sheet-head">
            <div class="profile-sheet-avatar" onclick="fecharModal(); abrirEditarPerfil();">
                <img src="${avatarSrc}" alt="Foto">
                <span class="profile-edit-pill"><i class="fa-solid fa-pen"></i></span>
            </div>
            <strong style="font-size:1.1rem;">${appState.userName}</strong>
            <span style="font-size:0.84rem;color:#64748B;">Agência: ${appState.agency} • Conta: ${appState.account}</span>
        </div>

        <div class="menu-list">
            <button class="menu-row-card" onclick="fecharModal(); abrirAssistente();">
                <i class="fa-solid fa-comments"></i><span>Fale com o Fistu</span><i class="fa-solid fa-chevron-right arrow"></i>
            </button>
            <button class="menu-row-card" onclick="fecharModal(); abrirEditarPerfil();">
                <i class="fa-solid fa-id-card"></i><span>Meus dados</span><i class="fa-solid fa-chevron-right arrow"></i>
            </button>
            <button class="menu-row-card" onclick="notificar('Biometria e proteção de conta ativas.')">
                <i class="fa-solid fa-shield-halved"></i><span>Segurança</span><i class="fa-solid fa-chevron-right arrow"></i>
            </button>
            <button class="menu-row-card" onclick="notificar('Acessibilidade: alvos de toque otimizados.')">
                <i class="fa-solid fa-universal-access"></i><span>Acessibilidade</span><i class="fa-solid fa-chevron-right arrow"></i>
            </button>
            <button class="menu-row-card" onclick="fecharModal(); abrirEditarPerfil();">
                <i class="fa-solid fa-gear"></i><span>Configurações</span><i class="fa-solid fa-chevron-right arrow"></i>
            </button>
        </div>
    `);
}

function abrirEditarPerfil() {
    document.getElementById('screenEditarPerfil')?.classList.add('open');
}

function fecharEditarPerfil() {
    document.getElementById('screenEditarPerfil')?.classList.remove('open');
}

function alterarFotoPerfil(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        appState.avatarDataUrl = reader.result;
        saveState();
        renderAll();
        notificar('Foto de perfil atualizada!');
    };
    reader.readAsDataURL(file);
}

function excluirFotoPerfil() {
    appState.avatarDataUrl = '';
    saveState();
    renderAll();
    notificar('Foto removida.');
}

function abrirModalEditarNome(tipo) {
    const isApp = tipo === 'app';
    abrirModal(isApp ? 'Nome no App' : 'Nome nos extratos e cartão', `
        <div class="modal-field">
            <label>${isApp ? 'Nome exibido dentro do App Fistu' : 'Nome completo nos comprovantes e cartão'}</label>
            <input type="text" id="editNameInput" value="${isApp ? appState.userName : appState.fullName}">
        </div>
        <button class="btn-primary-full" onclick="salvarNomePerfil('${tipo}')">Salvar</button>
    `);
}

function salvarNomePerfil(tipo) {
    const val = document.getElementById('editNameInput')?.value.trim();
    if (!val) return notificar('Informe um nome válido.');
    if (tipo === 'app') appState.userName = val;
    else appState.fullName = val;
    saveState();
    renderAll();
    fecharModal();
    notificar('Dados atualizados!');
}

/* ==========================================================
   NOTIFICAÇÕES, EXTRATO, COFRINHO, CARTÃO E BUSCA
   ========================================================== */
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
                    <i class="fa-solid fa-circle-info"></i>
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

function irParaAba(tab) {
    const map = { inicio: 'tabInicio', meu: 'tabMeuFistu', educacao: 'tabEducacao', menu: 'tabMenu' };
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

function fecharTodasSubTelas() {
    ['screenPix', 'screenInvestimentos', 'screenEditarPerfil', 'screenNotificacoes'].forEach(id => {
        document.getElementById(id)?.classList.remove('open');
    });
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

function abrirBuscaGlobal() {
    abrirModal('Pesquisar no Fistu', `
        <div class="modal-field">
            <label>Atalhos rápidos</label>
            <input type="text" id="globalSearchInp" placeholder="Ex: Pix, Cartão, Cofrinho, Educação, Investimentos..." oninput="filtrarBuscaGlobal()">
        </div>
        <div id="globalSearchResults" class="tx-list"></div>
    `);
    filtrarBuscaGlobal();
}

function filtrarBuscaGlobal() {
    const q = (document.getElementById('globalSearchInp')?.value || '').toLowerCase();
    const items = [
        { label: 'Área Pix', fn: 'fecharModal(); abrirTelaPix()' },
        { label: 'Extrato da Conta', fn: 'abrirModalExtrato()' },
        { label: 'Cofrinho Fistu', fn: 'abrirModalCofrinho()' },
        { label: 'Investimentos 100% CDI', fn: 'fecharModal(); abrirTelaInvestimentos()' },
        { label: 'Educação Financeira (Trilha)', fn: "fecharModal(); irParaAba('educacao')" },
        { label: 'Editar Perfil', fn: 'fecharModal(); abrirEditarPerfil()' },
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
        <button class="btn-primary-full" onclick="fecharModal(); abrirTelaPix();">Abrir Área Pix</button>
        <button class="btn-secondary-full" onclick="abrirModalCofrinho()">Guardar dinheiro no Cofrinho</button>
        <button class="btn-secondary-full" onclick="fecharModal(); irParaAba('educacao');">Ir para Trilha Educativa</button>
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
    for (const id of ['screenEditarPerfil', 'screenPix', 'screenInvestimentos', 'screenNotificacoes']) {
        const el = document.getElementById(id);
        if (el && el.classList.contains('open')) {
            el.classList.remove('open');
            return 'handled';
        }
    }
    const tabInicio = document.getElementById('tabInicio');
    if (tabInicio && !tabInicio.classList.contains('active')) {
        irParaAba('inicio');
        return 'handled';
    }
    return 'exit';
};

function iniciarSplashScreen() {
    const splash = document.getElementById('screenSplash');
    const status = document.getElementById('splashStatusText');
    if (!splash) return;

    setTimeout(() => {
        if (status) status.textContent = 'Carregando saldo e trilha...';
    }, 650);

    setTimeout(() => {
        splash.classList.add('fade-out');
        setTimeout(() => { splash.style.display = 'none'; }, 440);
    }, 1450);
}

document.addEventListener('DOMContentLoaded', () => {
    renderAll();
    iniciarSplashScreen();
});
