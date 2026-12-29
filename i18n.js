/* Shared trilingual language manager (JA / EN / ES) for Elsen Kingdom: Tale of Starlight.
 * - Persists preference separately from gameplay save data (localStorage key: 'elsen-lang-v1')
 * - Syncs seamlessly between index.html outer shell and desktop-game.html iframe via postMessage
 * - Keeps all gameplay logic, internal save keys (lumiere_raising_v1), and PWA behavior intact
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ELSEN_I18N = api;
})(typeof window !== 'undefined' ? window : globalThis, (win) => {
  'use strict';

  const LANG_KEY = 'elsen-lang-v1';
  const LANG_ORDER = ['ja', 'en', 'es', 'pt-BR'];
  const SUPPORTED = new Set(LANG_ORDER);
  const listeners = new Set();

  function normalizeLang(value) {
    if (typeof value !== 'string') return 'ja';
    const lower = value.trim().toLowerCase();
    if (lower === 'en' || lower.startsWith('en-')) return 'en';
    if (lower === 'es' || lower.startsWith('es-')) return 'es';
    if (lower === 'pt' || lower === 'pt-br' || lower === 'pt_br' || lower.startsWith('pt-')) return 'pt-BR';
    return 'ja';
  }

  function readInitialLang() {
    try {
      const params = new URLSearchParams(win.location?.search || '');
      const q = params.get('lang');
      if (q) {
        const lower = q.trim().toLowerCase();
        const norm = normalizeLang(q);
        if (SUPPORTED.has(norm) && (lower.startsWith('ja') || lower.startsWith('en') || lower.startsWith('es') || lower.startsWith('pt'))) {
          return norm;
        }
      }
    } catch {
      // Ignore URL parsing errors
    }
    try {
      const saved = win.localStorage?.getItem(LANG_KEY);
      if (saved && SUPPORTED.has(saved)) return saved;
    } catch {
      // Ignore storage access restrictions
    }
    return 'ja';
  }

  let currentLang = readInitialLang();

  const SHELL_TEXT = {
    ja: {
      docTitle: 'エルゼン王国 星灯りの育成物語',
      appName: '星灯りの育成物語',
      subtitle: 'エルゼン王国',
      viewportLabel: 'エルゼン王国 星灯りの育成物語',
      fsEnter: 'FULLSCREEN',
      fsExit: 'EXIT FULLSCREEN',
      fsEnterAria: '全画面表示に切り替え',
      fsExitAria: '全画面表示を解除',
      fsPromptDefault: '全画面でのプレイがおすすめです',
      fsPromptIOS: 'ホーム画面に追加で全画面プレイ可能',
      fsPromptAria: '全画面表示のおすすめ',
      closeGuide: '案内を閉じる',
      close: '閉じる',
      rotateGuideAria: '横画面表示の案内',
      rotatePwaTitle: '端末を横向きにしてください',
      rotatePwaDesc: 'アプリ版では横画面・全画面でのプレイを標準としています。',
      rotateBrowserTitle: '横画面でのプレイをおすすめします',
      rotateBrowserDesc: '端末を横向きにすると、画面をより大きく快適に表示できます。',
      fsToastPwa: 'ホーム画面から全画面（Webアプリ）モードで起動中です。',
      fsToastIos: 'iPhoneでは共有メニューから「ホーム画面に追加」し、ホーム画面から起動すると全画面でプレイできます。',
      fsToastIosShort: 'iPhoneでは共有メニューから「ホーム画面に追加」すると全画面でプレイできます。',
      fsToastUnsupported: 'お使いのブラウザーでは全画面表示を利用できません。このまま通常表示でプレイできます。',
      fsToastFailed: '全画面表示に切り替えられませんでした。通常表示のままプレイできます。',
      fsToastEnvFailed: 'この環境では全画面表示に切り替えられませんでした。通常表示のままプレイできます。',
      pwaBarAria: 'アプリとセーブ管理',
      backupBtn: 'セーブ引き継ぎ',
      backupBtnAria: 'セーブデータの引き継ぎとバックアップ',
      installBtn: 'アプリとしてインストール',
      installBtnAria: 'アプリとしてインストール',
      updateBanner: '新しいバージョンが利用可能です（セーブデータは保持されます）',
      updateApply: '今すぐ更新',
      updateApplying: '更新中…',
      updateLater: 'あとで',
      offlineBadge: 'オフラインモードでプレイ中',
      installedToast: 'アプリとしてインストールされました。ホーム画面から起動できます。',
      modalGuideDefault: '案内',
      installModalTitleIOS: 'iPhone / iPad でホーム画面に追加',
      installModalTitleOther: 'アプリとしてインストールする方法',
      installLeadIOS: 'Safariの共有メニューからホーム画面に追加すると、アドレスバーのないアプリとして横画面・全画面で快適にプレイできます。',
      installLeadAndroid: 'Chromeなどのブラウザメニューからアプリとしてホーム画面に追加できます。インストールせずにこのままブラウザで遊ぶことも可能です。',
      installLeadPC: '対応ブラウザ（Chrome / Edge など）のメニューまたはアドレスバーのアイコンから、アプリとしてインストールできます。通常どおりブラウザのままでもプレイできます。',
      installStepsIOS: [
        'Safariで開いていることを確認してください（LINE・X等のアプリ内ブラウザの場合は「Safariで開く」を選択）。',
        '画面下部（iPadは上部）の「共有」ボタン（四角から上向き矢印）をタップします。',
        'メニュー内の「ホーム画面に追加」を選び、右上の「追加」をタップします。',
        'ホーム画面に追加された「星灯りの育成物語」アイコンから起動してください。',
      ],
      installStepsAndroid: [
        'Chromeで本ページを開きます。',
        '画面右上のメニュー（⋮）をタップします。',
        '「アプリをインストール」または「ホーム画面に追加」を選択してください。',
      ],
      installStepsPC: [
        'ChromeまたはMicrosoft Edgeで本ページを開きます。',
        'アドレスバー右端のインストールアイコン、またはブラウザメニューの「アプリをインストール」を選択します。',
        '非対応ブラウザ（Firefox等）の場合は、ブックマークからそのまま快適にプレイできます。',
      ],
      installNoteIOS: '※ iOSの仕様上、Safari版とホーム画面アプリ版でセーブデータが別管理になる場合があります。すでにプレイ中の記録を引き継ぐ場合は、タイトル画面の「セーブ引き継ぎ」からコピーして移行できます。',
      backupTitle: 'セーブデータの引き継ぎ・バックアップ',
      backupLead: '育成記録・音量設定をJSONデータとして保存・復元できます。アップデート時も通常は自動で保持されますが、端末変更やiPhoneのSafari版→アプリ版への移行にご活用ください。',
      backupExportHeading: '1. 現在の記録を書き出す',
      backupCopyBtn: '引き継ぎコードをコピー',
      backupDownloadBtn: 'ファイルで保存 (.json)',
      backupEmptyNote: '現在このブラウザには保存済みのセーブデータがありません。',
      backupImportHeading: '2. 記録を読み込んで復元する',
      backupPlaceholder: 'ここに引き継ぎコード（JSON）を貼り付けるか、下のボタンからファイルを選択してください',
      backupRestoreBtn: '貼り付けたデータを復元',
      backupFileBtn: 'ファイルから復元',
      backupCopied: '引き継ぎコードをクリップボードにコピーしました。',
      backupCopiedFallback: '下の欄に引き継ぎコードを表示しました。全選択してコピーしてください。',
      backupDownloaded: 'セーブデータのバックアップファイルを書き出しました。',
      backupRestored: 'セーブデータを復元しました。タイトル画面を更新します…',
      backupPastePrompt: '引き継ぎコードを貼り付けてください。',
      backupReadFailed: 'ファイルの読み込みに失敗しました。',
      backupErrNoStorage: 'この環境ではセーブ保存領域にアクセスできません。',
      backupErrJson: '引き継ぎデータの形式が正しくありません（JSON解析エラー）。',
      backupErrEmpty: '引き継ぎデータが空または不正です。',
      backupErrWrongApp: 'このゲームの引き継ぎデータではありません。',
      backupErrNoData: '復元可能なセーブデータが含まれていません。',
      backupErrMissingFields: '育成セーブデータの必須項目が不足しています。',
      backupErrQuota: 'ブラウザの保存容量不足または制限により書き込めませんでした。',
      langLabel: '言語切替',
      langSwitchAria: '言語を切り替え（日本語・英語・スペイン語）',
    },
    en: {
      docTitle: 'Elsen Kingdom: Tale of Starlight',
      appName: 'Tale of Starlight',
      subtitle: 'Elsen Kingdom',
      viewportLabel: 'Elsen Kingdom: Tale of Starlight',
      fsEnter: 'FULLSCREEN',
      fsExit: 'EXIT FULLSCREEN',
      fsEnterAria: 'Switch to fullscreen',
      fsExitAria: 'Exit fullscreen',
      fsPromptDefault: 'Fullscreen mode is recommended',
      fsPromptIOS: 'Add to Home Screen for fullscreen',
      fsPromptAria: 'Fullscreen recommendation',
      closeGuide: 'Close notice',
      close: 'Close',
      rotateGuideAria: 'Landscape orientation notice',
      rotatePwaTitle: 'Please rotate your device',
      rotatePwaDesc: 'Landscape fullscreen is the standard mode for the installed app.',
      rotateBrowserTitle: 'Landscape view recommended',
      rotateBrowserDesc: 'Turn your device sideways for a larger, clearer view.',
      fsToastPwa: 'Running in fullscreen app mode from your Home Screen.',
      fsToastIos: 'On iPhone, open Share and choose "Add to Home Screen", then launch from your Home Screen for fullscreen.',
      fsToastIosShort: 'On iPhone, choose "Add to Home Screen" in Share for fullscreen play.',
      fsToastUnsupported: 'Fullscreen mode is unavailable in this browser. You can keep playing normally.',
      fsToastFailed: 'Could not enter fullscreen mode. You can continue playing in normal view.',
      fsToastEnvFailed: 'Fullscreen is unavailable in this environment. You can continue playing normally.',
      pwaBarAria: 'App & save management',
      backupBtn: 'Save Transfer',
      backupBtnAria: 'Back up or transfer save data',
      installBtn: 'Install App',
      installBtnAria: 'Install as an app',
      updateBanner: 'A new version is ready (your save data stays safe)',
      updateApply: 'Update Now',
      updateApplying: 'Updating…',
      updateLater: 'Later',
      offlineBadge: 'Playing offline',
      installedToast: 'Installed as an app. You can launch it from your Home Screen.',
      modalGuideDefault: 'Guide',
      installModalTitleIOS: 'Add to Home Screen (iPhone / iPad)',
      installModalTitleOther: 'How to Install as an App',
      installLeadIOS: 'Add this game from Safari’s Share menu to play in fullscreen landscape without the browser bar.',
      installLeadAndroid: 'Install from Chrome’s browser menu to launch directly from your Home Screen, or keep playing in your browser.',
      installLeadPC: 'Install from the address bar icon or browser menu in Chrome or Edge. You can also continue playing right in your browser.',
      installStepsIOS: [
        'Make sure this page is open in Safari (if opened inside another app, choose "Open in Safari").',
        'Tap the Share button (square with an upward arrow) at the bottom of the screen (top on iPad).',
        'Select "Add to Home Screen", then tap "Add" in the top right.',
        'Launch "Tale of Starlight" from your Home Screen icon.',
      ],
      installStepsAndroid: [
        'Open this page in Chrome.',
        'Tap the menu button (⋮) in the top right.',
        'Choose "Install app" or "Add to Home screen".',
      ],
      installStepsPC: [
        'Open this page in Chrome or Microsoft Edge.',
        'Click the install icon in the address bar, or select "Install app" from the browser menu.',
        'On other browsers (such as Firefox), bookmark this page to play comfortably anytime.',
      ],
      installNoteIOS: 'Note: On iOS, Safari and the Home Screen app store save data separately. Use "Save Transfer" on the title screen to copy your progress across.',
      backupTitle: 'Save Data Transfer & Backup',
      backupLead: 'Export or restore your progress and audio settings as JSON. Updates keep your save automatically, and you can use this when switching devices or moving from Safari to the Home Screen app.',
      backupExportHeading: '1. Export Current Save',
      backupCopyBtn: 'Copy Transfer Code',
      backupDownloadBtn: 'Download File (.json)',
      backupEmptyNote: 'No saved data was found in this browser yet.',
      backupImportHeading: '2. Restore Save Data',
      backupPlaceholder: 'Paste your transfer code (JSON) here, or select a backup file below',
      backupRestoreBtn: 'Restore Pasted Data',
      backupFileBtn: 'Restore from File',
      backupCopied: 'Transfer code copied to clipboard.',
      backupCopiedFallback: 'Transfer code placed below. Select all and copy it.',
      backupDownloaded: 'Save backup file downloaded.',
      backupRestored: 'Save data restored. Refreshing the title screen…',
      backupPastePrompt: 'Please paste a transfer code first.',
      backupReadFailed: 'Failed to read the selected file.',
      backupErrNoStorage: 'Storage access is unavailable in this environment.',
      backupErrJson: 'Invalid transfer data format (JSON parse error).',
      backupErrEmpty: 'Transfer data is empty or invalid.',
      backupErrWrongApp: 'This transfer data is not from Tale of Starlight.',
      backupErrNoData: 'No restorable save data was found.',
      backupErrMissingFields: 'Required save fields are missing.',
      backupErrQuota: 'Could not write save data due to browser storage limits.',
      langLabel: 'Language',
      langSwitchAria: 'Switch language (Japanese, English, Spanish)',
    },
    es: {
      docTitle: 'Reino de Elsen: Cuento de Luz Estelar',
      appName: 'Cuento de Luz Estelar',
      subtitle: 'Reino de Elsen',
      viewportLabel: 'Reino de Elsen: Cuento de Luz Estelar',
      fsEnter: 'PANTALLA COMPLETA',
      fsExit: 'SALIR',
      fsEnterAria: 'Activar pantalla completa',
      fsExitAria: 'Salir de pantalla completa',
      fsPromptDefault: 'Se recomienda pantalla completa',
      fsPromptIOS: 'Añadir a inicio para pantalla completa',
      fsPromptAria: 'Recomendación de pantalla completa',
      closeGuide: 'Cerrar aviso',
      close: 'Cerrar',
      rotateGuideAria: 'Aviso de vista horizontal',
      rotatePwaTitle: 'Gira tu dispositivo',
      rotatePwaDesc: 'En la app instalada se recomienda jugar en horizontal y pantalla completa.',
      rotateBrowserTitle: 'Mejor en vista horizontal',
      rotateBrowserDesc: 'Gira el dispositivo para ver el juego más grande y cómodo.',
      fsToastPwa: 'Jugando en modo app a pantalla completa desde la pantalla de inicio.',
      fsToastIos: 'En iPhone, abre Compartir, elige «Añadir a pantalla de inicio» y ábrelo desde allí para jugar a pantalla completa.',
      fsToastIosShort: 'En iPhone, elige «Añadir a pantalla de inicio» en Compartir para pantalla completa.',
      fsToastUnsupported: 'Este navegador no admite pantalla completa. Puedes seguir jugando normalmente.',
      fsToastFailed: 'No se pudo activar la pantalla completa. Puedes continuar en vista normal.',
      fsToastEnvFailed: 'La pantalla completa no está disponible aquí. Puedes seguir jugando normalmente.',
      pwaBarAria: 'Gestión de app y partida',
      backupBtn: 'Respaldar',
      backupBtnAria: 'Respaldar o transferir partida guardada',
      installBtn: 'Instalar app',
      installBtnAria: 'Instalar como aplicación',
      updateBanner: 'Hay una nueva versión disponible (tu partida se conserva)',
      updateApply: 'Actualizar',
      updateApplying: 'Actualizando…',
      updateLater: 'Luego',
      offlineBadge: 'Modo sin conexión',
      installedToast: 'Instalada como aplicación. Puedes abrirla desde la pantalla de inicio.',
      modalGuideDefault: 'Guía',
      installModalTitleIOS: 'Añadir a inicio (iPhone / iPad)',
      installModalTitleOther: 'Cómo instalar como aplicación',
      installLeadIOS: 'Añade este juego desde el menú Compartir de Safari para jugar en horizontal sin barra del navegador.',
      installLeadAndroid: 'Instala desde el menú de Chrome para abrirlo desde tu pantalla de inicio, o sigue jugando en el navegador.',
      installLeadPC: 'Instala desde el icono de la barra de direcciones o el menú de Chrome o Edge. También puedes seguir jugando aquí.',
      installStepsIOS: [
        'Comprueba que esta página esté abierta en Safari (si la abriste en otra app, elige «Abrir en Safari»).',
        'Pulsa el botón «Compartir» (cuadro con flecha hacia arriba) abajo (o arriba en iPad).',
        'Elige «Añadir a pantalla de inicio» y pulsa «Añadir» arriba a la derecha.',
        'Abre «Cuento de Luz Estelar» desde el icono de tu pantalla de inicio.',
      ],
      installStepsAndroid: [
        'Abre esta página en Chrome.',
        'Pulsa el menú (⋮) en la esquina superior derecha.',
        'Elige «Instalar aplicación» o «Añadir a pantalla de inicio».',
      ],
      installStepsPC: [
        'Abre esta página en Chrome o Microsoft Edge.',
        'Haz clic en el icono de instalación en la barra de direcciones o elige «Instalar aplicación» en el menú.',
        'En otros navegadores (como Firefox), guarda esta página en marcadores para volver fácilmente.',
      ],
      installNoteIOS: 'Nota: En iOS, Safari y la app de inicio guardan partidas por separado. Usa «Respaldar» en la pantalla de título para trasladar tu progreso.',
      backupTitle: 'Respaldo y traslado de partida',
      backupLead: 'Exporta o restaura tu progreso y ajustes de sonido como JSON. Las actualizaciones conservan tu partida, y esto resulta útil al cambiar de dispositivo o pasar de Safari a la app.',
      backupExportHeading: '1. Exportar partida actual',
      backupCopyBtn: 'Copiar código',
      backupDownloadBtn: 'Guardar archivo (.json)',
      backupEmptyNote: 'Aún no hay ninguna partida guardada en este navegador.',
      backupImportHeading: '2. Restaurar partida',
      backupPlaceholder: 'Pega aquí tu código de respaldo (JSON) o selecciona un archivo abajo',
      backupRestoreBtn: 'Restaurar código',
      backupFileBtn: 'Restaurar archivo',
      backupCopied: 'Código de respaldo copiado al portapapeles.',
      backupCopiedFallback: 'El código aparece abajo. Selecciónalo completo y cópialo.',
      backupDownloaded: 'Archivo de respaldo descargado.',
      backupRestored: 'Partida restaurada. Actualizando pantalla de título…',
      backupPastePrompt: 'Pega primero un código de respaldo.',
      backupReadFailed: 'No se pudo leer el archivo seleccionado.',
      backupErrNoStorage: 'No es posible acceder al almacenamiento en este entorno.',
      backupErrJson: 'Formato de respaldo no válido (error de JSON).',
      backupErrEmpty: 'El respaldo está vacío o es inválido.',
      backupErrWrongApp: 'Este respaldo no pertenece a Cuento de Luz Estelar.',
      backupErrNoData: 'No se encontraron datos restaurables.',
      backupErrMissingFields: 'Faltan campos obligatorios en los datos guardados.',
      backupErrQuota: 'No se pudo guardar por límites de almacenamiento del navegador.',
      langLabel: 'Idioma',
      langSwitchAria: 'Cambiar idioma (japonés, inglés, español)',
    },
    'pt-BR': {
      docTitle: 'Reino de Elsen: Conto de Luz Estelar',
      appName: 'Conto de Luz Estelar',
      subtitle: 'Reino de Elsen',
      viewportLabel: 'Reino de Elsen: Conto de Luz Estelar',
      fsEnter: 'TELA CHEIA',
      fsExit: 'SAIR',
      fsEnterAria: 'Ativar tela cheia',
      fsExitAria: 'Sair da tela cheia',
      fsPromptDefault: 'Recomendamos jogar em tela cheia',
      fsPromptIOS: 'Adicione à Tela de Início para tela cheia',
      fsPromptAria: 'Recomendação de tela cheia',
      closeGuide: 'Fechar aviso',
      close: 'Fechar',
      rotateGuideAria: 'Aviso de modo horizontal',
      rotatePwaTitle: 'Gire o seu aparelho',
      rotatePwaDesc: 'No aplicativo instalado, o padrão é jogar na horizontal em tela cheia.',
      rotateBrowserTitle: 'Melhor na horizontal',
      rotateBrowserDesc: 'Gire o aparelho na horizontal para ver o jogo maior e mais confortável.',
      fsToastPwa: 'Jogando em modo aplicativo em tela cheia pela Tela de Início.',
      fsToastIos: 'No iPhone, abra Compartilhar, toque em “Adicionar à Tela de Início” e abra pelo ícone para jogar em tela cheia.',
      fsToastIosShort: 'No iPhone, toque em “Adicionar à Tela de Início” em Compartilhar para jogar em tela cheia.',
      fsToastUnsupported: 'Este navegador não suporta tela cheia. Você pode continuar jogando normalmente.',
      fsToastFailed: 'Não foi possível ativar a tela cheia. Você pode continuar na visualização normal.',
      fsToastEnvFailed: 'A tela cheia não está disponível neste ambiente. Você pode continuar jogando normalmente.',
      pwaBarAria: 'Gerenciamento do app e do save',
      backupBtn: 'Backup do Save',
      backupBtnAria: 'Fazer backup ou transferir dados salvos',
      installBtn: 'Instalar App',
      installBtnAria: 'Instalar como aplicativo',
      updateBanner: 'Uma nova versão está disponível (seus dados salvos continuam seguros)',
      updateApply: 'Atualizar agora',
      updateApplying: 'Atualizando…',
      updateLater: 'Depois',
      offlineBadge: 'Jogando offline',
      installedToast: 'Instalado como aplicativo. Você já pode abrir pela Tela de Início.',
      modalGuideDefault: 'Guia',
      installModalTitleIOS: 'Adicionar à Tela de Início (iPhone / iPad)',
      installModalTitleOther: 'Como instalar como aplicativo',
      installLeadIOS: 'Adicione este jogo pelo menu Compartilhar do Safari para jogar na horizontal em tela cheia, sem a barra do navegador.',
      installLeadAndroid: 'Instale pelo menu do Chrome para abrir direto da Tela de Início, ou continue jogando no navegador.',
      installLeadPC: 'Instale pelo ícone na barra de endereço ou pelo menu do Chrome ou Edge. Você também pode continuar jogando no navegador.',
      installStepsIOS: [
        'Verifique se esta página está aberta no Safari (se abriu em outro app, escolha “Abrir no Safari”).',
        'Toque no botão “Compartilhar” (quadrado com seta para cima) na parte inferior (ou superior no iPad).',
        'Escolha “Adicionar à Tela de Início” e toque em “Adicionar” no canto superior direito.',
        'Abra “Conto de Luz Estelar” pelo ícone na sua Tela de Início.',
      ],
      installStepsAndroid: [
        'Abra esta página no Chrome.',
        'Toque no menu (⋮) no canto superior direito.',
        'Escolha “Instalar aplicativo” ou “Adicionar à tela inicial”.',
      ],
      installStepsPC: [
        'Abra esta página no Chrome ou Microsoft Edge.',
        'Clique no ícone de instalação na barra de endereço ou selecione “Instalar aplicativo” no menu.',
        'Em outros navegadores (como o Firefox), salve esta página nos favoritos para jogar quando quiser.',
      ],
      installNoteIOS: 'Obs.: No iOS, o Safari e o app da Tela de Início guardam dados salvos separadamente. Use “Backup do Save” na tela inicial para transferir seu progresso.',
      backupTitle: 'Backup e Transferência de Save',
      backupLead: 'Exporte ou restaure seu progresso e ajustes de som em JSON. As atualizações mantêm seu save automaticamente, e isso ajuda ao trocar de aparelho ou migrar do Safari para o app.',
      backupExportHeading: '1. Exportar dados atuais',
      backupCopyBtn: 'Copiar código',
      backupDownloadBtn: 'Salvar arquivo (.json)',
      backupEmptyNote: 'Ainda não há dados salvos neste navegador.',
      backupImportHeading: '2. Restaurar dados salvos',
      backupPlaceholder: 'Cole aqui seu código de transferência (JSON) ou selecione um arquivo abaixo',
      backupRestoreBtn: 'Restaurar código',
      backupFileBtn: 'Restaurar arquivo',
      backupCopied: 'Código copiado para a área de transferência.',
      backupCopiedFallback: 'O código apareceu abaixo. Selecione tudo e copie.',
      backupDownloaded: 'Arquivo de backup salvo com sucesso.',
      backupRestored: 'Dados restaurados. Atualizando a tela inicial…',
      backupPastePrompt: 'Cole um código de transferência primeiro.',
      backupReadFailed: 'Não foi possível ler o arquivo selecionado.',
      backupErrNoStorage: 'O acesso ao armazenamento não está disponível neste ambiente.',
      backupErrJson: 'Formato de dados inválido (erro ao ler JSON).',
      backupErrEmpty: 'Os dados de transferência estão vazios ou inválidos.',
      backupErrWrongApp: 'Estes dados não pertencem a Conto de Luz Estelar.',
      backupErrNoData: 'Nenhum dado restaurável foi encontrado.',
      backupErrMissingFields: 'Faltam campos obrigatórios nos dados salvos.',
      backupErrQuota: 'Não foi possível salvar devido ao limite de armazenamento do navegador.',
      langLabel: 'Idioma',
      langSwitchAria: 'Trocar idioma (japonês, inglês, espanhol, português do Brasil)',
    },
  };

  function applyDocumentLang(lang) {
    const doc = win.document;
    if (!doc) return;
    if (doc.documentElement) {
      doc.documentElement.lang = lang;
      doc.documentElement.dataset.lang = lang;
    }
    const text = SHELL_TEXT[lang] || SHELL_TEXT.ja;
    doc.title = text.docTitle;
  }

  function broadcastLang(lang) {
    try {
      const origin = win.location?.origin && win.location.origin !== 'null' ? win.location.origin : '*';
      // Child -> Parent
      if (win.parent && win.parent !== win) {
        win.parent.postMessage({ type: 'elsen-lang', lang }, origin);
      }
      // Parent -> Child iframe
      const frame = win.document?.getElementById('game-frame');
      if (frame && frame.contentWindow) {
        frame.contentWindow.postMessage({ type: 'elsen-lang', lang }, origin);
      }
    } catch {
      // Ignore postMessage restriction
    }
  }

  function setLang(next, options = {}) {
    const normalized = normalizeLang(next);
    const silent = Boolean(options.silent);
    const skipBroadcast = Boolean(options.skipBroadcast);
    const changed = normalized !== currentLang;
    currentLang = normalized;

    try {
      win.localStorage?.setItem(LANG_KEY, currentLang);
    } catch {
      // Ignore storage error
    }

    applyDocumentLang(currentLang);
    if (!skipBroadcast) {
      broadcastLang(currentLang);
    }
    if (changed && !silent) {
      for (const cb of listeners) {
        try {
          cb(currentLang);
        } catch {
          // Keep language listeners resilient
        }
      }
    }
    return currentLang;
  }

  function toggleLang() {
    const idx = LANG_ORDER.indexOf(currentLang);
    return setLang(LANG_ORDER[(idx + 1) % LANG_ORDER.length]);
  }

  function getLang() {
    return currentLang;
  }

  function isEn() {
    return currentLang === 'en';
  }

  function isEs() {
    return currentLang === 'es';
  }

  function isPtBr() {
    return currentLang === 'pt-BR';
  }

  function isTranslated() {
    return currentLang !== 'ja';
  }

  function getData(lang = currentLang) {
    if (lang === 'en') return win.ELSEN_EN || null;
    if (lang === 'es') return win.ELSEN_ES || null;
    if (lang === 'pt-BR') return win.ELSEN_PT_BR || null;
    return null;
  }

  function shell(key) {
    const pack = SHELL_TEXT[currentLang] || SHELL_TEXT.ja;
    return key in pack ? pack[key] : SHELL_TEXT.ja[key];
  }

  function onChange(cb) {
    if (typeof cb === 'function') listeners.add(cb);
    return () => listeners.delete(cb);
  }

  // Listen for cross-frame language sync and storage events
  if (win && typeof win.addEventListener === 'function') {
    win.addEventListener('message', (event) => {
      const data = event.data;
      if (!data || typeof data !== 'object' || data.type !== 'elsen-lang') return;
      if (typeof data.lang !== 'string') return;
      const normalized = normalizeLang(data.lang);
      if (normalized !== currentLang) {
        setLang(normalized, { skipBroadcast: true });
      }
    });

    win.addEventListener('storage', (event) => {
      if (event.key === LANG_KEY && typeof event.newValue === 'string') {
        const normalized = normalizeLang(event.newValue);
        if (normalized !== currentLang) {
          setLang(normalized, { skipBroadcast: true });
        }
      }
    });
  }

  applyDocumentLang(currentLang);

  return {
    LANG_KEY,
    LANG_ORDER,
    getLang,
    isEn,
    isEs,
    isPtBr,
    isTranslated,
    getData,
    setLang,
    toggleLang,
    shell,
    onChange,
    applyDocumentLang,
    broadcastLang,
  };
});

