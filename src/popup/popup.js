(() => {
  "use strict";
  const api = globalThis.browser || globalThis.chrome;
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const $ = (id) => document.getElementById(id);

  let tabId = null;
  let host = "";
  let settings = WVFS.merge({});

  async function load() {
    settings = WVFS.merge(await api.storage.sync.get(null));
    const t = settings.shortcuts.toggle[0];
    $("shortcut").innerHTML = "";
    if (t) {
      const k = document.createElement("kbd");
      k.textContent = WVFS.bindingLabel(t, isMac);
      $("shortcut").append(k);
    } else {
      $("shortcut").textContent = "none set";
    }
    $("global").checked = settings.enabled;
    $("quality").value = settings.quality;
    $("site").checked = !WVFS.hostInList(host, settings.disabledSites);
    $("site").disabled = !host;
    $("always").checked = WVFS.hostInList(host, settings.alwaysSites);
    $("always").disabled = !host;
  }

  async function status() {
    const [tab] = await api.tabs.query({ active: true, currentWindow: true });
    if (!tab) return null;
    tabId = tab.id;
    try {
      return await api.tabs.sendMessage(tabId, { type: "status" }, { frameId: 0 });
    } catch (_) {
      return null; // browser pages, store pages, or the tab predates the install
    }
  }

  async function init() {
    const res = await status();
    if (res) {
      host = res.host || "";
      $("host").textContent = host || "this page";
      const p = res.page;
      if (!p) $("status").textContent = "Reload this tab to use the extension here.";
      else if (p.active) $("status").textContent = "A video is in windowed fullscreen.";
      else if (!p.enabled) $("status").textContent = "Turned off for this page.";
      else if (p.hasVideo) $("status").textContent = "Video found on this page.";
      else $("status").textContent = "No visible video on this page yet.";
      $("toggle").disabled = !p || (!p.active && !p.enabled);
    } else {
      $("status").textContent = "Not available on this page (browser and store pages block extensions). Try reloading the tab.";
      $("toggle").disabled = true;
    }
    await load();
  }

  $("toggle").addEventListener("click", async () => {
    if (tabId == null) return;
    try {
      await api.tabs.sendMessage(tabId, { type: "toggle" }, { frameId: 0 });
    } catch (_) {}
    window.close();
  });

  $("quality").addEventListener("change", (e) => api.storage.sync.set({ quality: e.target.value }));

  $("global").addEventListener("change", async (e) => {
    await api.storage.sync.set({ enabled: e.target.checked });
    $("reload").hidden = false;
  });

  // A site is on one list at most: switching it off stops "always fill the
  // tab", and "always fill the tab" switches it back on.
  $("site").addEventListener("change", async (e) => {
    const h = WVFS.normalizeHost(host);
    if (!h) return;
    const patch = { disabledSites: WVFS.withoutHost(settings.disabledSites, h) };
    if (!e.target.checked) {
      patch.disabledSites.push(h);
      patch.alwaysSites = WVFS.withoutHost(settings.alwaysSites, h);
      $("always").checked = false;
    }
    await api.storage.sync.set(patch);
    Object.assign(settings, patch);
    $("reload").hidden = false;
  });

  $("always").addEventListener("change", async (e) => {
    const h = WVFS.normalizeHost(host);
    if (!h) return;
    const patch = { alwaysSites: WVFS.withoutHost(settings.alwaysSites, h) };
    if (e.target.checked) {
      patch.alwaysSites.push(h);
      patch.disabledSites = WVFS.withoutHost(settings.disabledSites, h);
      $("site").checked = true;
    }
    await api.storage.sync.set(patch);
    Object.assign(settings, patch);
  });

  $("options").addEventListener("click", () => {
    api.runtime.openOptionsPage();
    window.close();
  });

  init();
})();
