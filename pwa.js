/* PWA lifecycle manager for エルゼン王国 星灯りの育成物語
 * - Registers scoped Service Worker (./sw.js, scope: ./)
 * - Handles safe automatic updates (never reloads mid-gameplay; applies cleanly on Title / safe scenes)
 * - Provides Title-screen install button (beforeinstallprompt + iOS Safari & fallback guide)
 * - Manages Smartphone PWA landscape orientation lock attempts (guarded for non-supporting devices)
 * - Handles offline state indicator & background media cache warming
 * - Provides optional non-destructive save export/import (localStorage backup & iOS browser->PWA transfer)
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else api.mount(root);
})(typeof window !== 'undefined' ? window : this, () => {
  'use strict';

  const SAVE_KEYS = {
    game: 'lumiere_raising_v1',
    bgm: 'elsen-bgm-preferences-v1',
    se: 'elsen-se-preferences-v1',
  };

  const BACKUP_FORMAT = 'elsen-starlight-save-backup-v1';
  const SAFE_UPDATE_SCENES = new Set(['title', 'ending-summary']);

  function isSafeUpdateScene(scene) {
    return SAFE_UPDATE_SCENES.has(scene || 'title');
  }

  function exportSaveBundle(storage) {
    const store = storage || (typeof window !== 'undefined' ? window.localStorage : null);
    if (!store) return null;
    const data = {};
    let hasAny = false;
    for (const [alias, key] of Object.entries(SAVE_KEYS)) {
      try {
        const raw = store.getItem(key);
        if (raw !== null) {
          data[key] = JSON.parse(raw);
          hasAny = true;
        }
      } catch {
        // Skip malformed legacy entries without breaking export
      }
    }
    return {
      format: BACKUP_FORMAT,
      appId: 'elsen-starlight-raising',
      exportedAt: new Date().toISOString(),
      hasAny,
      keys: data,
    };
  }

  function tr(key) {
    return typeof window !== 'undefined' && window.ELSEN_I18N
      ? window.ELSEN_I18N.shell(key)
      : key;
  }

  function validateAndImportSaveBundle(rawText, storage) {
    const store = storage || (typeof window !== 'undefined' ? window.localStorage : null);
    if (!store) return { ok: false, reason: tr('backupErrNoStorage') };

    let parsed;
    try {
      parsed = typeof rawText === 'string' ? JSON.parse(rawText.trim()) : rawText;
    } catch {
      return { ok: false, reason: tr('backupErrJson') };
    }

    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, reason: tr('backupErrEmpty') };
    }

    // Support both full backup bundle and direct game-save JSON
    let keysMap = null;
    if (parsed.format === BACKUP_FORMAT && parsed.keys && typeof parsed.keys === 'object') {
      keysMap = parsed.keys;
    } else if (typeof parsed.name === 'string' && typeof parsed.turn === 'number') {
      keysMap = { [SAVE_KEYS.game]: parsed };
    } else {
      return { ok: false, reason: tr('backupErrWrongApp') };
    }

    const allowedKeys = new Set(Object.values(SAVE_KEYS));
    const entries = Object.entries(keysMap).filter(([k, v]) => allowedKeys.has(k) && v && typeof v === 'object');
    if (entries.length === 0) {
      return { ok: false, reason: tr('backupErrNoData') };
    }

    // Validate main game save structure if present
    const gameEntry = entries.find(([k]) => k === SAVE_KEYS.game);
    if (gameEntry) {
      const g = gameEntry[1];
      if (typeof g.name !== 'string' || typeof g.turn !== 'number' || !g.stats || typeof g.stats !== 'object') {
        return { ok: false, reason: tr('backupErrMissingFields') };
      }
    }

    let importedCount = 0;
    try {
      for (const [key, val] of entries) {
        store.setItem(key, JSON.stringify(val));
        importedCount++;
      }
    } catch {
      return { ok: false, reason: tr('backupErrQuota') };
    }

    return { ok: true, importedCount };
  }

  async function tryLockLandscape(win) {
    try {
      const orientation = win.screen && win.screen.orientation;
      if (orientation && typeof orientation.lock === 'function') {
        await orientation.lock('landscape');
        return true;
      }
    } catch {
      // iOS Safari, desktop browsers, and browsers requiring fullscreen reject lock() — safe to ignore
    }
    return false;
  }

  function mount(win) {
    const doc = win.document;
    const shell = win.ELSEN_SHELL || null;

    const titleBar = doc.getElementById('pwa-title-bar');
    const installBtn = doc.getElementById('pwa-install-btn');
    const backupBtn = doc.getElementById('pwa-backup-btn');
    const updateBanner = doc.getElementById('pwa-update-banner');
    const updateApplyBtn = doc.getElementById('pwa-update-apply');
    const updateLaterBtn = doc.getElementById('pwa-update-later');
    const offlineBadge = doc.getElementById('pwa-offline-badge');

    const modal = doc.getElementById('pwa-modal');
    const modalTitle = doc.getElementById('pwa-modal-title');
    const modalBody = doc.getElementById('pwa-modal-body');
    const modalClose = doc.getElementById('pwa-modal-close');

    let deferredPrompt = null;
    let isInstalled = false;
    let swRegistration = null;
    let waitingWorker = null;
    let updateDismissedForVersion = null;
    let refreshing = false;
    let currentScene = shell ? shell.getScene() : 'title';
    let warmRequested = false;

    function getDevice() {
      if (shell && typeof shell.getDeviceContext === 'function') {
        return shell.getDeviceContext();
      }
      const nav = win.navigator || {};
      const ua = nav.userAgent || '';
      const isIOS = /iP(hone|ad|od)/.test(ua) || (nav.platform === 'MacIntel' && (nav.maxTouchPoints || 0) > 1);
      const isAndroid = /Android/i.test(ua);
      const isPWA =
        nav.standalone === true ||
        Boolean(win.matchMedia && (
          win.matchMedia('(display-mode: standalone)').matches ||
          win.matchMedia('(display-mode: fullscreen)').matches
        ));
      const isSmartphone =
        /iPhone|iPod/i.test(ua) ||
        (isAndroid && /Mobile/i.test(ua));
      return { isIOS, isAndroid, isPWA, isSmartphone, isSmartphonePWA: isPWA && isSmartphone };
    }

    function openModal(title, renderContent) {
      if (!modal || !modalTitle || !modalBody) return;
      modalTitle.textContent = title;
      modalBody.textContent = '';
      if (typeof renderContent === 'function') {
        renderContent(modalBody);
      }
      modal.hidden = false;
      if (modalClose) modalClose.focus();
    }

    function closeModal() {
      if (modal) modal.hidden = true;
    }

    function syncPwaLanguage() {
      if (titleBar) titleBar.setAttribute('aria-label', tr('pwaBarAria'));
      if (backupBtn) {
        backupBtn.setAttribute('aria-label', tr('backupBtnAria'));
        const label = backupBtn.querySelector('span:last-child');
        if (label) label.textContent = tr('backupBtn');
      }
      if (installBtn) {
        installBtn.setAttribute('aria-label', tr('installBtnAria'));
        const label = installBtn.querySelector('span:last-child');
        if (label) label.textContent = tr('installBtn');
      }
      if (updateBanner) {
        const text = updateBanner.querySelector('.pwa-update-text');
        if (text) text.textContent = tr('updateBanner');
      }
      if (updateApplyBtn && !updateApplyBtn.disabled) {
        updateApplyBtn.textContent = tr('updateApply');
      }
      if (updateLaterBtn) updateLaterBtn.textContent = tr('updateLater');
      if (offlineBadge) {
        const label = offlineBadge.querySelector('span:last-child');
        if (label) label.textContent = tr('offlineBadge');
      }
      if (modalClose) modalClose.setAttribute('aria-label', tr('close'));
    }

    function syncOfflineIndicator() {
      if (!offlineBadge) return;
      const online = win.navigator ? win.navigator.onLine !== false : true;
      offlineBadge.hidden = online;
    }

    function syncInstallVisibility() {
      const dev = getDevice();
      const installedNow = isInstalled || dev.isPWA;
      const showTitleBar = currentScene === 'title';

      if (installBtn) {
        installBtn.hidden = !showTitleBar || installedNow;
        installBtn.dataset.mode = deferredPrompt ? 'native' : (dev.isIOS ? 'ios' : 'guide');
      }
      if (backupBtn) {
        backupBtn.hidden = !showTitleBar;
      }
      if (titleBar) {
        const anyChildVisible = Boolean(
          (installBtn && !installBtn.hidden) || (backupBtn && !backupBtn.hidden)
        );
        const nextHidden = !showTitleBar || !anyChildVisible;
        const changed = titleBar.hidden !== nextHidden;
        titleBar.hidden = nextHidden;
        if (changed && shell) shell.schedulePaint();
      }
    }

    function syncUpdateBanner() {
      if (!updateBanner) return;
      const ready = Boolean(waitingWorker);
      const safe = isSafeUpdateScene(currentScene);
      const suppressed = Boolean(updateDismissedForVersion && updateDismissedForVersion === waitingWorker);
      const nextHidden = !(ready && safe && !suppressed);
      const changed = updateBanner.hidden !== nextHidden;
      updateBanner.hidden = nextHidden;
      if (changed && shell) shell.schedulePaint();
    }

    function showInstallGuideModal() {
      const dev = getDevice();
      const title = dev.isIOS
        ? tr('installModalTitleIOS')
        : tr('installModalTitleOther');

      openModal(title, (container) => {
        const lead = doc.createElement('p');
        lead.className = 'pwa-modal-lead';
        if (dev.isIOS) {
          lead.textContent = tr('installLeadIOS');
        } else if (dev.isAndroid) {
          lead.textContent = tr('installLeadAndroid');
        } else {
          lead.textContent = tr('installLeadPC');
        }
        container.appendChild(lead);

        const list = doc.createElement('ol');
        list.className = 'pwa-step-list';
        const steps = dev.isIOS
          ? tr('installStepsIOS')
          : dev.isAndroid
            ? tr('installStepsAndroid')
            : tr('installStepsPC');

        for (const text of steps) {
          const li = doc.createElement('li');
          li.textContent = text;
          list.appendChild(li);
        }
        container.appendChild(list);

        if (dev.isIOS) {
          const note = doc.createElement('p');
          note.className = 'pwa-modal-note';
          note.textContent = tr('installNoteIOS');
          container.appendChild(note);
        }
      });
    }

    function showSaveBackupModal() {
      const bundle = exportSaveBundle(win.localStorage);
      const hasSave = Boolean(bundle && bundle.hasAny);

      openModal(tr('backupTitle'), (container) => {
        const lead = doc.createElement('p');
        lead.className = 'pwa-modal-lead';
        lead.textContent = tr('backupLead');
        container.appendChild(lead);

        const status = doc.createElement('p');
        status.className = 'pwa-modal-status';
        status.setAttribute('role', 'status');
        status.setAttribute('aria-live', 'polite');

        const exportSection = doc.createElement('div');
        exportSection.className = 'pwa-modal-section';

        const exportTitle = doc.createElement('h4');
        exportTitle.textContent = tr('backupExportHeading');
        exportSection.appendChild(exportTitle);

        const exportActions = doc.createElement('div');
        exportActions.className = 'pwa-modal-actions';

        const copyBtn = doc.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'pwa-action-btn';
        copyBtn.textContent = tr('backupCopyBtn');
        copyBtn.disabled = !hasSave;

        const downloadBtn = doc.createElement('button');
        downloadBtn.type = 'button';
        downloadBtn.className = 'pwa-action-btn pwa-action-secondary';
        downloadBtn.textContent = tr('backupDownloadBtn');
        downloadBtn.disabled = !hasSave;

        exportActions.append(copyBtn, downloadBtn);
        exportSection.appendChild(exportActions);

        if (!hasSave) {
          const emptyNote = doc.createElement('p');
          emptyNote.className = 'pwa-modal-note';
          emptyNote.textContent = tr('backupEmptyNote');
          exportSection.appendChild(emptyNote);
        }

        const importSection = doc.createElement('div');
        importSection.className = 'pwa-modal-section';

        const importTitle = doc.createElement('h4');
        importTitle.textContent = tr('backupImportHeading');
        importSection.appendChild(importTitle);

        const textarea = doc.createElement('textarea');
        textarea.className = 'pwa-backup-textarea';
        textarea.rows = 4;
        textarea.placeholder = tr('backupPlaceholder');
        importSection.appendChild(textarea);

        const importActions = doc.createElement('div');
        importActions.className = 'pwa-modal-actions';

        const restoreBtn = doc.createElement('button');
        restoreBtn.type = 'button';
        restoreBtn.className = 'pwa-action-btn';
        restoreBtn.textContent = tr('backupRestoreBtn');

        const fileLabel = doc.createElement('label');
        fileLabel.className = 'pwa-action-btn pwa-action-secondary';
        fileLabel.textContent = tr('backupFileBtn');

        const fileInput = doc.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = '.json,application/json';
        fileInput.hidden = true;
        fileLabel.appendChild(fileInput);

        importActions.append(restoreBtn, fileLabel);
        importSection.appendChild(importActions);

        container.append(exportSection, importSection, status);

        copyBtn.addEventListener('click', async () => {
          const latest = exportSaveBundle(win.localStorage);
          if (!latest || !latest.hasAny) return;
          const jsonText = JSON.stringify(latest);
          try {
            if (win.navigator && win.navigator.clipboard && win.navigator.clipboard.writeText) {
              await win.navigator.clipboard.writeText(jsonText);
              status.textContent = tr('backupCopied');
              status.dataset.tone = 'ok';
            } else {
              textarea.value = jsonText;
              textarea.select();
              status.textContent = tr('backupCopiedFallback');
              status.dataset.tone = 'ok';
            }
          } catch {
            textarea.value = jsonText;
            textarea.select();
            status.textContent = tr('backupCopiedFallback');
            status.dataset.tone = 'ok';
          }
        });

        downloadBtn.addEventListener('click', () => {
          const latest = exportSaveBundle(win.localStorage);
          if (!latest || !latest.hasAny) return;
          const blob = new Blob([JSON.stringify(latest, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = doc.createElement('a');
          const stamp = new Date().toISOString().slice(0, 10);
          a.href = url;
          a.download = `elsen-starlight-save-${stamp}.json`;
          doc.body.appendChild(a);
          a.click();
          a.remove();
          win.setTimeout(() => URL.revokeObjectURL(url), 1000);
          status.textContent = tr('backupDownloaded');
          status.dataset.tone = 'ok';
        });

        function applyImportText(text) {
          const res = validateAndImportSaveBundle(text, win.localStorage);
          if (!res.ok) {
            status.textContent = res.reason;
            status.dataset.tone = 'error';
            return;
          }
          status.textContent = tr('backupRestored');
          status.dataset.tone = 'ok';
          win.setTimeout(() => {
            closeModal();
            if (shell && typeof shell.reloadGameFrame === 'function') {
              shell.reloadGameFrame();
            } else {
              win.location.reload();
            }
          }, 700);
        }

        restoreBtn.addEventListener('click', () => {
          if (!textarea.value.trim()) {
            status.textContent = tr('backupPastePrompt');
            status.dataset.tone = 'error';
            return;
          }
          applyImportText(textarea.value);
        });

        fileInput.addEventListener('change', () => {
          const file = fileInput.files && fileInput.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => applyImportText(String(reader.result || ''));
          reader.onerror = () => {
            status.textContent = tr('backupReadFailed');
            status.dataset.tone = 'error';
          };
          reader.readAsText(file, 'utf-8');
        });
      });
    }

    function requestBackgroundWarm() {
      if (warmRequested) return;
      if (!win.navigator || win.navigator.onLine === false) return;
      const controller = win.navigator.serviceWorker && win.navigator.serviceWorker.controller;
      if (!controller) return;
      warmRequested = true;
      // Delay warm-up slightly so initial title render & audio stay snappy
      win.setTimeout(() => {
        try {
          const activeCtrl = win.navigator.serviceWorker && win.navigator.serviceWorker.controller;
          if (activeCtrl && win.navigator.onLine !== false) {
            activeCtrl.postMessage({ type: 'WARM_OFFLINE_CACHE', includeHeavy: false });
          }
        } catch {
          // Non-critical optimization
        }
      }, 3500);
    }

    function trackRegistration(reg) {
      swRegistration = reg;

      if (reg.waiting && win.navigator.serviceWorker.controller) {
        waitingWorker = reg.waiting;
        syncUpdateBanner();
      }

      reg.addEventListener('updatefound', () => {
        const installing = reg.installing;
        if (!installing) return;
        installing.addEventListener('statechange', () => {
          if (installing.state === 'installed') {
            if (win.navigator.serviceWorker.controller) {
              // New version precached & verified; hold until safe scene (never force-reload during gameplay)
              waitingWorker = reg.waiting || installing;
              syncUpdateBanner();
            } else {
              // Very first install finished — begin gentle offline media warm-up
              requestBackgroundWarm();
            }
          }
        });
      });
    }

    function checkForUpdates() {
      if (!swRegistration) return;
      if (win.navigator && win.navigator.onLine === false) return;
      try {
        swRegistration.update().catch(() => {});
      } catch {
        // Ignore transient update check failures
      }
    }

    function applyWaitingUpdate() {
      if (!waitingWorker) return;
      if (updateApplyBtn) {
        updateApplyBtn.disabled = true;
        updateApplyBtn.textContent = tr('updateApplying');
      }
      try {
        waitingWorker.postMessage({ type: 'SKIP_WAITING' });
      } catch {
        win.location.reload();
      }
    }

    async function registerServiceWorker() {
      if (!('serviceWorker' in win.navigator)) return;
      // Only register on http/https origins (skip file:// or opaque origins)
      if (!/^https?:$/i.test(win.location.protocol)) return;

      try {
        const reg = await win.navigator.serviceWorker.register('./sw.js', {
          scope: './',
          updateViaCache: 'none',
        });
        trackRegistration(reg);
        requestBackgroundWarm();

        // Check for updates on startup, foreground return, online reconnect, and periodic interval
        checkForUpdates();
        win.setInterval(checkForUpdates, 30 * 60 * 1000);
      } catch {
        // Never break browser gameplay if SW registration is unavailable (e.g., restricted preview iframe)
      }
    }

    // Wire install prompt events
    win.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      deferredPrompt = event;
      syncInstallVisibility();
      if (shell) shell.schedulePaint();
    });

    win.addEventListener('appinstalled', () => {
      isInstalled = true;
      deferredPrompt = null;
      closeModal();
      syncInstallVisibility();
      if (shell) {
        shell.showToast(tr('installedToast'));
        shell.schedulePaint();
      }
    });

    if (installBtn) {
      installBtn.addEventListener('click', async () => {
        if (deferredPrompt) {
          try {
            await deferredPrompt.prompt();
            const choice = await deferredPrompt.userChoice;
            if (choice && choice.outcome === 'accepted') {
              isInstalled = true;
              deferredPrompt = null;
              syncInstallVisibility();
            }
          } catch {
            showInstallGuideModal();
          }
          return;
        }
        showInstallGuideModal();
      });
    }

    if (backupBtn) {
      backupBtn.addEventListener('click', showSaveBackupModal);
    }

    if (modalClose) {
      modalClose.addEventListener('click', closeModal);
    }

    if (modal) {
      modal.addEventListener('click', (event) => {
        if (event.target === modal) closeModal();
      });
    }

    win.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modal && !modal.hidden) {
        closeModal();
      }
    });

    if (updateApplyBtn) {
      updateApplyBtn.addEventListener('click', applyWaitingUpdate);
    }

    if (updateLaterBtn) {
      updateLaterBtn.addEventListener('click', () => {
        updateDismissedForVersion = waitingWorker;
        syncUpdateBanner();
      });
    }

    if ('serviceWorker' in win.navigator) {
      win.navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (refreshing) return;
        // Only reload when we explicitly applied a waiting update (never unexpectedly mid-session)
        if (waitingWorker) {
          refreshing = true;
          win.location.reload();
        }
      });

      win.navigator.serviceWorker.addEventListener('message', (event) => {
        const data = event.data;
        if (!data || typeof data !== 'object') return;
        if (data.type === 'WARM_PROGRESS' && data.done) {
          doc.documentElement.dataset.offlineReady = 'true';
        }
      });
    }

    // Smartphone PWA orientation lock attempt (on load & first user gesture; completely safe on iOS/unsupported)
    const dev = getDevice();
    if (dev.isSmartphonePWA) {
      tryLockLandscape(win);
      const lockOnGesture = () => {
        tryLockLandscape(win);
      };
      win.addEventListener('pointerdown', lockOnGesture, { passive: true, once: true });
    }

    // Listen for scene transitions from whole-canvas.js
    if (shell && typeof shell.onSceneChange === 'function') {
      shell.onSceneChange((nextScene) => {
        currentScene = nextScene;
        if (nextScene === 'title') {
          // Allow re-showing update notice when player safely returns to Title
          updateDismissedForVersion = null;
        }
        syncInstallVisibility();
        syncUpdateBanner();
      });
    }

    // React to online/offline & foreground visibility transitions
    win.addEventListener('online', () => {
      syncOfflineIndicator();
      checkForUpdates();
      requestBackgroundWarm();
    });
    win.addEventListener('offline', syncOfflineIndicator);
    doc.addEventListener('visibilitychange', () => {
      if (doc.visibilityState === 'visible') {
        checkForUpdates();
        if (getDevice().isSmartphonePWA) tryLockLandscape(win);
      }
    });

    if (win.ELSEN_I18N && typeof win.ELSEN_I18N.onChange === 'function') {
      win.ELSEN_I18N.onChange(() => {
        syncPwaLanguage();
        if (shell) shell.schedulePaint();
      });
    }

    syncPwaLanguage();
    syncOfflineIndicator();
    syncInstallVisibility();
    syncUpdateBanner();

    if (doc.readyState === 'complete') {
      registerServiceWorker();
    } else {
      win.addEventListener('load', registerServiceWorker, { once: true });
    }

    win.ELSEN_PWA = {
      checkForUpdates,
      exportSaveBundle: () => exportSaveBundle(win.localStorage),
      importSaveBundle: (text) => validateAndImportSaveBundle(text, win.localStorage),
      getDevice,
    };
  }

  return {
    SAVE_KEYS,
    BACKUP_FORMAT,
    isSafeUpdateScene,
    exportSaveBundle,
    validateAndImportSaveBundle,
    tryLockLandscape,
    mount,
  };
});
