# Fistu BB — Versão Mobile-First inspirada no Banco do Brasil

## 1. Visão Geral e Objetivo
Aplicação web mobile-first do **Fistu** modelada sobre a arquitetura visual e fluxos de navegação do aplicativo **Banco do Brasil (BB)**, preservando a identidade verde do Fistu com acentos amarelos de destaque e o cartão verde frente/verso interativo.

## 2. Arquitetura e Componentes
- **Frontend Mobile-Only (`www/`)**:
  - `www/index.html`, `www/styles.css`, `www/app.js`, `www/manifest.json` e `www/assets/*`.
  - **4 abas principais** acessadas pela barra flutuante inferior (`.bb-floating-nav`):
    - **Início (`#tabInicio`)**: header verde com saldo em carrossel (`Saldo` / `Cofrinho Fistu`), toggle de privacidade (olho), pílulas rápidas (`Fazer Pix`, `Cofrinho Fistu`, `Poupança`), 4 atalhos (`Extrato`, `Investimentos`, `Pix`, `Pedir dinheiro`), card promocional Shopping, card Pix inline com contatos recentes, **Cartão Verde Fistu** com flip 3D frente/verso, gráfico **Minhas Finanças** e resumo de **Investimentos**.
    - **Meu Fistu (`#tabMeuFistu`)**: stories circulares com borda amarela (`Crédito`, `Cofrinho`, `Seguros`, `Investim...`, `Trilha Edu`), grid 2x2 (`Conta Fistu Cash`, `Cartões`, `FistuCoins`, `Trilha Educativa`), card **Meu Cofrinho** e carrossel **Mais para você!**.
    - **Shopping Fistu (`#tabShopping`)**: grid 2 colunas de gift cards (`Uber`, `PlayStation`, `Google Play`, `Xbox`, `Nintendo`, `Microsoft Office 365`, `Roblox`, `Free Fire`) com resgate via Saldo ou FistuCoins.
    - **Menu (`#tabMenu`)**: lista de acessos em cards brancos arredondados com pill `Fale com o Fistu`.
  - **Camadas sobrepostas e ergonomia mobile:**
    - Popover flutuante do avatar (`Notificações`, `Atendimento`, `Preferências`, `Trocar de contas`, `Sair`), sub-tela `Notificações` (`#screenNotificacoes`), bottom-sheet modal reutilizável (`#sheetModalOverlay`), FAB de atendimento e toast.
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
