# Fistu BB — Versão Mobile-First inspirada no Banco do Brasil

## 1. Visão Geral e Objetivo
Aplicação web mobile-first do **Fistu** modelada sobre a arquitetura visual e fluxos de navegação do aplicativo **Banco do Brasil (BB)**, preservando a identidade verde do Fistu com acentos amarelos de destaque e o cartão verde frente/verso interativo.

## 2. Arquitetura e Componentes
- **Frontend Mobile-Only (`www/`)**:
  - `www/index.html`, `www/styles.css`, `www/app.js`, `www/manifest.json` e `www/assets/*`.
  - **4 abas principais** acessadas pela barra flutuante inferior (`.bb-floating-nav`):
    - **Início (`#tabInicio`)**: header verde com saldo em carrossel (`Saldo` / `Cofrinho Fistu`), toggle de privacidade (olho), pílulas rápidas (`Fazer Pix`, `Cofrinho Fistu`, `Investir`), 4 atalhos (`Extrato`, `Investimentos`, `Pix`, `Educação` — sem `Pedir dinheiro`), card destaque Trilha Educativa, **Cartão Verde Fistu** com flip 3D frente/verso, gráfico **Minhas Finanças**, resumo **Meus investimentos Fistu** (com botão `Saiba mais`), carrossel **Meus benefícios** e botão `Personalizar tela`.
    - **Meu Fistu (`#tabMeuFistu`)**: stories circulares com borda amarela (`Pix`, `Cofrinho`, `Seguros`, `Investim...`, `Educação`), grid 2x2 (`Conta Fistu Cash`, `Cartões`, `FistuCoins`, `Trilha Educativa`), card **Meu Cofrinho** e carrossel **Mais para você!**.
    - **Educação (`#tabEducacao`, substituindo o Shopping):** header verde com métricas (`XP`, `Dias`, `Coins`, `Vidas`) e conversão de FistuCoins em saldo, seletor de 4 níveis (`Iniciante`, `Interm.`, `Analista`, `Sênior`), Missão Diária, banner da unidade ponta a ponta e lista de etapas com quizzes interativos (+20 FistuCoins e +R$ 5,00 por conclusão).
    - **Menu (`#tabMenu`)**: lista de acessos em cards brancos arredondados (sem Shopping Fistu, com Educação Financeira e Perfil).
  - **Telas dedicadas e camadas sobrepostas:**
    - **Tela de Loading / Splash Screen (`#screenSplash`):** exibida na abertura do app (~1.45s) com ícone e wordmark Fistu, brilho dourado animado, barra de progresso linear e fade-out suave para Login/Home.
    - **Tela de Entrada/Login (`#screenLogin`):** visual glass estilo BB com avatar, conta mascarada, botão amarelo `Acessar conta` e atalhos rápidos.
    - **Área Pix (`#screenPix`):** todo o fluxo de Pix centralizado (input de chave, contatos recentes, Transferir, Pagar QR, Minha chave e histórico de Pix).
    - **Investimentos (`#screenInvestimentos`):** tabs `CARTEIRA` / `ASSESSORIA`, gráfico donut `Saldo Bruto Total`, lista de aplicações (`CDB Fistu 100% CDI`, `Cofrinho Fistu`) e botão fixo amarelo `INVESTIR`.
    - **Perfil & Editar Perfil (`#screenEditarPerfil`):** sheet de perfil com avatar editável + sub-tela dedicada para escolher/excluir foto da galeria e editar nome no app e nos extratos/cartão.
    - Popover flutuante do avatar, sub-tela `Notificações` (`#screenNotificacoes`), bottom-sheet modal reutilizável, FAB de atendimento e toast.
    - `100dvh`, `viewport-fit=cover`, `overscroll-behavior-y: none`, `touch-action: manipulation`, alvos de toque ≥ 48px, classe `body.is-android-apk` full-bleed e `window.handleAndroidBack()` para o botão Voltar físico/gesto do Android.
- **Empacotamento Android Nativo (`.apk`):**
  - `android/app/src/main/res/mipmap-*`: ícones oficiais do Fistu.
  - `compilar-fistu-apk.ps1`: compila `www/*` em WebView nativa (`package="br.com.fistu.bb"`, `portrait`, status bar `#1B5E3B`, navigation bar `#FFFFFF` com ícones escuros) via `aapt2`, `javac`, `d8`, `zipalign` e `apksigner`, salvando `FistuBB.apk` em `Downloads` e na raiz do projeto.
  - `.github/workflows/build-apk.yml`: pipeline na nuvem (`ubuntu-latest` com Android SDK pré-instalado) que gera e publica `FistuBB.apk` como Artifact sem exigir Android SDK local.
- **`netlify.toml`**: Configuração de preview web estático (`publish = "www"`).

## 3. Fluxo de Execução
1. `DOMContentLoaded` carrega `appState` do `localStorage` (ou `DEFAULT_STATE`) e executa `renderAll()`.
2. Ações financeiras (Pix, Depósito, Cofrinho, Aporte CDB, Compra Shopping, Conclusão de módulo na Trilha) validam saldo/coins, atualizam `appState`, registram nova entrada em `transactions` (que alimenta Extrato e Notificações), persistem em `localStorage` e re-renderizam toda a UI.
3. O botão de olho alterna `appState.hideValues`, mascarando ou revelando valores em todas as abas simultaneamente.

## 4. O Porquê das Decisões
- **Vanilla HTML/CSS/JS sem bundler:** permite abrir diretamente no navegador ou publicar instantaneamente no Netlify sem depender de Node.js/build local.
- **Identidade Fistu sobre a ergonomia BB:** mantém a familiaridade estrutural das telas enviadas (header curvo, popover do avatar, floating pill bottom nav, cards brancos limpos e acentos amarelos) enquanto aplica a cor primária verde da marca Fistu e o cartão verde fornecido.
- **Persistência em `localStorage`:** garante protótipo 100% interativo e testável offline sem exigir backend.

## 5. Pontos de Atenção e Evoluções Futuras
- Integrar com o backend/API real do Fistu (autenticação, Pix real e banco de dados persistente).
- Adicionar modo escuro opcional em Preferências e histórico mensal interativo no gráfico Minhas Finanças.
