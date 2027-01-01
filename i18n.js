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
  const LANG_ORDER = ['ja', 'en', 'es', 'pt-BR', 'zh-TW', 'ko-KR'];
  const SUPPORTED = new Set(LANG_ORDER);
  const listeners = new Set();

  function normalizeLang(value) {
    if (typeof value !== 'string') return 'ja';
    const lower = value.trim().toLowerCase();
    if (lower === 'en' || lower.startsWith('en-')) return 'en';
    if (lower === 'es' || lower.startsWith('es-')) return 'es';
    if (lower === 'pt' || lower === 'pt-br' || lower === 'pt_br' || lower.startsWith('pt-')) return 'pt-BR';
    if (lower === 'zh' || lower === 'zh-tw' || lower === 'zh_tw' || lower === 'zh-hant' || lower === 'zh_hant' || lower === 'zh-hk' || lower.startsWith('zh-')) return 'zh-TW';
    if (lower === 'ko' || lower === 'ko-kr' || lower === 'ko_kr' || lower.startsWith('ko-')) return 'ko-KR';
    return 'ja';
  }

  function readInitialLang() {
    try {
      const params = new URLSearchParams(win.location?.search || '');
      const q = params.get('lang');
      if (q) {
        const lower = q.trim().toLowerCase();
        const norm = normalizeLang(q);
        if (SUPPORTED.has(norm) && (lower.startsWith('ja') || lower.startsWith('en') || lower.startsWith('es') || lower.startsWith('pt') || lower.startsWith('zh') || lower.startsWith('ko'))) {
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
    'zh-TW': {
      docTitle: '艾爾森王國 星燈育成物語',
      appName: '星燈育成物語',
      subtitle: '艾爾森王國',
      viewportLabel: '艾爾森王國 星燈育成物語',
      fsEnter: '全螢幕顯示',
      fsExit: '離開全螢幕',
      fsEnterAria: '切換為全螢幕顯示',
      fsExitAria: '離開全螢幕顯示',
      fsPromptDefault: '建議使用全螢幕遊玩',
      fsPromptIOS: '加入主畫面即可全螢幕遊玩',
      fsPromptAria: '全螢幕遊玩建議',
      closeGuide: '關閉說明',
      close: '關閉',
      rotateGuideAria: '橫向顯示建議',
      rotatePwaTitle: '請將裝置轉為橫向',
      rotatePwaDesc: '應用程式版預設以橫向全螢幕進行遊玩。',
      rotateBrowserTitle: '建議以橫向畫面遊玩',
      rotateBrowserDesc: '將裝置橫放可以更寬廣舒適地欣賞畫面。',
      fsToastPwa: '目前已從主畫面以全螢幕應用程式模式啟動。',
      fsToastIos: '在 iPhone 上，請從分享選單點選「加入主畫面」，並從主畫面圖示啟動即可全螢幕遊玩。',
      fsToastIosShort: '在 iPhone 上，從分享選單點選「加入主畫面」即可全螢幕遊玩。',
      fsToastUnsupported: '您目前的瀏覽器不支援全螢幕顯示，可以直接以一般畫面繼續遊玩。',
      fsToastFailed: '無法切換為全螢幕顯示，請以一般畫面繼續遊玩。',
      fsToastEnvFailed: '此環境無法切換全螢幕顯示，請以一般畫面繼續遊玩。',
      pwaBarAria: '應用程式與存檔管理',
      backupBtn: '存檔繼承與備份',
      backupBtnAria: '繼承或備份遊戲存檔',
      installBtn: '安裝應用程式',
      installBtnAria: '安裝為應用程式',
      updateBanner: '有新版本可供更新（遊戲存檔將會完整保留）',
      updateApply: '立即更新',
      updateApplying: '更新中……',
      updateLater: '稍後再說',
      offlineBadge: '離線模式遊玩中',
      installedToast: '已安裝為應用程式，您現在可以從主畫面直接啟動。',
      modalGuideDefault: '說明',
      installModalTitleIOS: '在 iPhone / iPad 加入主畫面',
      installModalTitleOther: '如何安裝為應用程式',
      installLeadIOS: '從 Safari 的分享選單加入主畫面後，就能以無網址列的橫向全螢幕應用程式舒適遊玩。',
      installLeadAndroid: '可從 Chrome 等瀏覽器選單加入主畫面成為應用程式，也可不安裝直接於瀏覽器遊玩。',
      installLeadPC: '可從支援的瀏覽器（Chrome / Edge 等）選單或網址列圖示安裝為應用程式，也能照常於瀏覽器遊玩。',
      installStepsIOS: [
        '請確認目前是以 Safari 開啟本頁（若從 LINE、X 等 App 內建瀏覽器開啟，請選擇「在 Safari 開啟」）。',
        '點選畫面下方（iPad 為上方）的「分享」按鈕（方框加上向上箭頭）。',
        '在選單中選擇「加入主畫面」，再點選右上角的「新增」。',
        '從主畫面上的「星燈育成物語」圖示啟動遊戲即可。',
      ],
      installStepsAndroid: [
        '使用 Chrome 開啟本頁面。',
        '點選畫面右上角的選單（⋮）。',
        '選擇「安裝應用程式」或「加到主畫面」。',
      ],
      installStepsPC: [
        '使用 Chrome 或 Microsoft Edge 開啟本頁面。',
        '點擊網址列右側的安裝圖示，或在瀏覽器選單選擇「安裝應用程式」。',
        '若使用其他瀏覽器（如 Firefox），加入書籤即可隨時輕鬆遊玩。',
      ],
      installNoteIOS: '※ 受限於 iOS 系統機制，Safari 版與主畫面應用程式版的存檔可能會分開保存。若要轉移現有進度，請從標題畫面的「存檔繼承與備份」複製並還原。',
      backupTitle: '存檔繼承與備份',
      backupLead: '可將育成紀錄與音量設定匯出或還原為 JSON 資料。更新時通常會自動保留存檔，更換裝置或從 iPhone Safari 版轉移至應用程式版時歡迎善加利用。',
      backupExportHeading: '1. 匯出目前的紀錄',
      backupCopyBtn: '複製繼承碼',
      backupDownloadBtn: '儲存為檔案 (.json)',
      backupEmptyNote: '目前此瀏覽器尚未儲存任何育成紀錄。',
      backupImportHeading: '2. 讀取並還原紀錄',
      backupPlaceholder: '請在此貼上繼承碼（JSON），或點選下方按鈕選擇備份檔案',
      backupRestoreBtn: '還原貼上的資料',
      backupFileBtn: '從檔案還原',
      backupCopied: '已將繼承碼複製到剪貼簿。',
      backupCopiedFallback: '已在下方欄位顯示繼承碼，請全選並自行複製。',
      backupDownloaded: '已匯出存檔備份檔案。',
      backupRestored: '已還原存檔資料，正在重新整理標題畫面……',
      backupPastePrompt: '請先貼上繼承碼。',
      backupReadFailed: '讀取檔案失敗。',
      backupErrNoStorage: '此環境無法存取存檔空間。',
      backupErrJson: '繼承資料格式不正確（JSON 解析錯誤）。',
      backupErrEmpty: '繼承資料為空或無效。',
      backupErrWrongApp: '這份資料並非本遊戲的存檔備份。',
      backupErrNoData: '檔案中未包含可還原的存檔資料。',
      backupErrMissingFields: '育成存檔資料缺少必要欄位。',
      backupErrQuota: '瀏覽器儲存空間不足或受到限制，無法寫入資料。',
      langLabel: '語言切換',
      langSwitchAria: '切換語言（日文、英文、西班牙文、巴西葡萄牙文、繁體中文）',
    },
    'ko-KR': {
      docTitle: '엘젠 왕국 별빛의 육성 이야기',
      appName: '별빛의 육성 이야기',
      subtitle: '엘젠 왕국',
      viewportLabel: '엘젠 왕국 별빛의 육성 이야기',
      fsEnter: '전체 화면',
      fsExit: '전체 화면 종료',
      fsEnterAria: '전체 화면으로 전환',
      fsExitAria: '전체 화면 해제',
      fsPromptDefault: '전체 화면으로 플레이하는 것을 추천합니다',
      fsPromptIOS: '홈 화면에 추가하면 전체 화면으로 플레이할 수 있습니다',
      fsPromptAria: '전체 화면 플레이 안내',
      closeGuide: '안내 닫기',
      close: '닫기',
      rotateGuideAria: '가로 화면 안내',
      rotatePwaTitle: '기기를 가로로 돌려 주세요',
      rotatePwaDesc: '앱 모드에서는 가로 전체 화면 플레이를 기본으로 지원합니다.',
      rotateBrowserTitle: '가로 화면 플레이를 추천합니다',
      rotateBrowserDesc: '기기를 가로로 돌리면 더 크고 쾌적한 화면으로 즐길 수 있습니다.',
      fsToastPwa: '홈 화면에서 전체 화면(웹 앱) 모드로 실행 중입니다.',
      fsToastIos: 'iPhone에서는 공유 메뉴에서 “홈 화면에 추가”한 뒤, 홈 화면 아이콘으로 실행하면 전체 화면으로 플레이할 수 있습니다.',
      fsToastIosShort: 'iPhone에서는 공유 메뉴에서 “홈 화면에 추가”하면 전체 화면으로 플레이할 수 있습니다.',
      fsToastUnsupported: '사용 중인 브라우저에서는 전체 화면을 지원하지 않습니다. 현재 화면 그대로 플레이하실 수 있습니다.',
      fsToastFailed: '전체 화면으로 전환하지 못했습니다. 일반 화면으로 계속 플레이하실 수 있습니다.',
      fsToastEnvFailed: '이 환경에서는 전체 화면으로 전환할 수 없습니다. 일반 화면으로 계속 플레이하실 수 있습니다.',
      pwaBarAria: '앱 및 저장 데이터 관리',
      backupBtn: '데이터 백업',
      backupBtnAria: '저장 데이터 이어받기 및 백업',
      installBtn: '앱으로 설치',
      installBtnAria: '앱으로 설치',
      updateBanner: '새 버전이 준비되었습니다 (저장 데이터는 안전하게 유지됩니다)',
      updateApply: '지금 업데이트',
      updateApplying: '업데이트 중…',
      updateLater: '나중에',
      offlineBadge: '오프라인 모드로 플레이 중',
      installedToast: '앱으로 설치되었습니다. 홈 화면에서 바로 실행할 수 있습니다.',
      modalGuideDefault: '안내',
      installModalTitleIOS: 'iPhone / iPad 홈 화면에 추가하기',
      installModalTitleOther: '앱으로 설치하는 방법',
      installLeadIOS: 'Safari 공유 메뉴에서 홈 화면에 추가하면 주소창 없이 가로 전체 화면 앱으로 쾌적하게 플레이할 수 있습니다.',
      installLeadAndroid: 'Chrome 등의 브라우저 메뉴에서 앱으로 홈 화면에 추가할 수 있습니다. 설치하지 않고 브라우저에서 그대로 즐기실 수도 있습니다.',
      installLeadPC: '지원 브라우저(Chrome / Edge 등)의 메뉴나 주소창 아이콘에서 앱으로 설치할 수 있습니다. 일반 브라우저 상태 그대로도 플레이할 수 있습니다.',
      installStepsIOS: [
        'Safari에서 이 페이지가 열려 있는지 확인해 주세요. (카카오톡·X 등의 인앱 브라우저라면 “Safari로 열기”를 선택해 주세요.)',
        '화면 하단(iPad는 상단)의 “공유” 버튼(네모에 위쪽 화살표)을 탭합니다.',
        '메뉴에서 “홈 화면에 추가”를 선택하고 오른쪽 상단의 “추가”를 탭합니다.',
        '홈 화면에 추가된 “별빛의 육성 이야기” 아이콘으로 실행해 주세요.',
      ],
      installStepsAndroid: [
        'Chrome에서 이 페이지를 엽니다.',
        '화면 오른쪽 상단의 메뉴(⋮)를 탭합니다.',
        '“앱 설치” 또는 “홈 화면에 추가”를 선택해 주세요.',
      ],
      installStepsPC: [
        'Chrome 또는 Microsoft Edge에서 이 페이지를 엽니다.',
        '주소창 오른쪽의 설치 아이콘이나 브라우저 메뉴에서 “앱 설치”를 선택합니다.',
        '미지원 브라우저(Firefox 등)에서는 북마크에 추가해 두시면 언제든 편하게 플레이할 수 있습니다.',
      ],
      installNoteIOS: '※ iOS 정책상 Safari와 홈 화면 앱의 저장 데이터가 별도로 관리될 수 있습니다. 기존 기록을 옮기려면 타이틀 화면의 “데이터 백업”에서 복사해 복원해 주세요.',
      backupTitle: '저장 데이터 이어받기 및 백업',
      backupLead: '육성 기록과 음량 설정을 JSON 데이터로 내보내거나 복원할 수 있습니다. 업데이트 시에도 보통 자동으로 유지되지만, 기기 변경이나 iPhone Safari→앱 전환 시 활용해 주세요.',
      backupExportHeading: '1. 현재 기록 내보내기',
      backupCopyBtn: '이어받기 코드 복사',
      backupDownloadBtn: '파일로 저장 (.json)',
      backupEmptyNote: '현재 이 브라우저에 저장된 육성 기록이 없습니다.',
      backupImportHeading: '2. 기록 불러오기 및 복원',
      backupPlaceholder: '여기에 이어받기 코드(JSON)를 붙여넣거나 아래 버튼으로 백업 파일을 선택해 주세요',
      backupRestoreBtn: '붙여넣은 데이터 복원',
      backupFileBtn: '파일에서 복원',
      backupCopied: '이어받기 코드를 클립보드에 복사했습니다.',
      backupCopiedFallback: '아래 입력란에 이어받기 코드를 표시했습니다. 전체 선택 후 복사해 주세요.',
      backupDownloaded: '저장 데이터 백업 파일을 내보냈습니다.',
      backupRestored: '저장 데이터를 복원했습니다. 타이틀 화면을 새로고침합니다…',
      backupPastePrompt: '먼저 이어받기 코드를 붙여넣어 주세요.',
      backupReadFailed: '파일을 읽지 못했습니다.',
      backupErrNoStorage: '이 환경에서는 저장 공간에 접근할 수 없습니다.',
      backupErrJson: '이어받기 데이터 형식이 올바르지 않습니다 (JSON 파싱 오류).',
      backupErrEmpty: '이어받기 데이터가 비어 있거나 올바르지 않습니다.',
      backupErrWrongApp: '이 게임의 저장 데이터가 아닙니다.',
      backupErrNoData: '복원할 수 있는 저장 데이터가 포함되어 있지 않습니다.',
      backupErrMissingFields: '육성 저장 데이터의 필수 항목이 누락되었습니다.',
      backupErrQuota: '브라우저 저장 용량 부족 또는 제한으로 기록을 저장할 수 없습니다.',
      langLabel: '언어 선택',
      langSwitchAria: '언어 변경 (일본어, 영어, 스페인어, 브라질 포르투갈어, 번체 중국어, 한국어)',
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

  function isZhTw() {
    return currentLang === 'zh-TW';
  }

  function isKoKr() {
    return currentLang === 'ko-KR';
  }

  function isTranslated() {
    return currentLang !== 'ja';
  }

  function getData(lang = currentLang) {
    if (lang === 'en') return win.ELSEN_EN || null;
    if (lang === 'es') return win.ELSEN_ES || null;
    if (lang === 'pt-BR') return win.ELSEN_PT_BR || null;
    if (lang === 'zh-TW') return win.ELSEN_ZH_TW || null;
    if (lang === 'ko-KR') return win.ELSEN_KO_KR || null;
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
    isZhTw,
    isKoKr,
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

