/* Mudah CMS Website — Light/Dark Theme Toggle, EN/BM Switcher, Role Tabs */
(function () {
  var dict = {
    en: {
      "nav.showcase": "Demo",
      "nav.arch": "Architecture",
      "nav.features": "Modules",
      "nav.roles": "White-Label",
      "nav.deploy": "Deploy",
      "nav.guide": "Guide",
      "nav.download": "Download",
      "hero.meta": "LARAVEL 13 · SQLITE · ZERO NPM · APACHE-2.0",
      "hero.title": "The crash-proof CMS built for real client handovers.",
      "hero.lead": "Ship client websites on shared cPanel hosting without MySQL, Node.js, or fragile plugins. Visual Page Builder, White-Label Client Panel, and sandboxed AI Studio in a single 9.8 MB ZIP.",
      "hero.dl": "Download v1.1.8 ZIP",
      "hero.source": "Browse Source",
      "m.sections": "Modular Builder Sections",
      "m.blueprints": "One-Click Starter Blueprints",
      "m.npm": "npm Build Steps Required",
      "m.lang": "100% Bilingual Parity",
      "arch.title": "Engineered so nothing breaks in production.",
      "arch.sub": "Every theme, add-on, and AI-generated bundle passes strict static analysis before touching disk.",
      "a1.t": "Zero-PHP Theme Engine",
      "a1.d": "Themes contain only theme.json, templates/*.html, and static assets. Protected themes/starter fallback guarantees zero white-screens. Four built-in themes: Starter, Editorial, Storefront and Showcase.",
      "a2.t": "Zero-PHP & Zero-JS Add-ons",
      "a2.d": "Add-ons are restricted to addon.json, template.html, and style.css. Validated by ExtensionSecurityScanner & SafeTemplateEngine.",
      "a3.t": "Hardened Auth, 2FA & CSP",
      "a3.d": "Pure-PHP RFC 6238 TOTP with local SVG QR, Email/Telegram OTP, 8 recovery codes, 5-attempt brute-force lockout, custom admin URL, strict nonce-based Content Security Policy, and encrypted secrets.",
      "feat.title": "Complete stack, zero plugin tax.",
      "feat.sub": "Enable only the modules each client needs from Super Admin settings.",
      "f1.t": "Visual Section Page Builder",
      "f1.d": "23 modular sections, 6 blueprints, per-page header/footer toggles, Header Menu Controls, and Complete Footer Customizer.",
      "f2.t": "AI Studio & MCP Connector",
      "f2.d": "Generate themes & add-ons via BYOK Gemini/OpenAI, copy-paste format, or external AI agents over REST & MCP JSON-RPC 2.0 with expiring, theme-limited tokens.",
      "f3.t": "E-Commerce & Orders",
      "f3.d": "WhatsApp Checkout and DuitNow QR / Bank Transfer, stock counts with low-stock alerts, a private order status page and email receipts for buyers, and CSV export.",
      "f4.t": "Blog, SEO & Fast Images",
      "f4.d": "Pure-Vanilla WYSIWYG editor, custom blog label and URL slug, automatic sitemap.xml, Open Graph share tags, and smaller WebP image copies for phones.",
      "f5.t": "Forms, Bio Links & Gallery",
      "f5.d": "Contact Form Custom Fields Builder, Form Inbox, Link-in-Bio page, Visitor Stats, and Gallery with keyboard Prev/Next Lightbox.",
      "f6.t": "Email & Telegram Bot Alerts",
      "f6.d": "Crash-proof notifications via cPanel sendmail, Custom SMTP, or Telegram Bot for orders, low stock, form leads, OTPs, security lockouts, and new versions. Telegram connects in a few taps, with no chat ID to look up.",
      "roles.title": "Designed for freelancers handing over to clients.",
      "roles.sub": "Keep technical controls in Super Admin. Give clients a clean, white-labeled workspace with optional structure lock.",
      "roles.tab_client": "Client / Editor Panel",
      "roles.tab_admin": "Super Admin / Developer",
      "roles.c_tag": "WHITE-LABEL FRIENDLY",
      "roles.c_title": "Your agency brand, zero technical clutter.",
      "roles.c_desc": "Super Admin can set a custom Client Panel brand name (defaults to Mudah CMS) and lock page structure so clients only edit text and images safely.",
      "roles.c1": "Visual Page Builder (content/image edits; structure lockable)",
      "roles.c2": "Pages, Header Menu Controls, Posts & WYSIWYG Editor",
      "roles.c3": "Media Library, Bio Links, Gallery & Display Settings",
      "roles.c4": "Products, Orders, Form Inbox, Custom Form Fields & CSV Export",
      "roles.c5": "Design Tokens, Mood Presets, Fonts & Footer Customizer",
      "roles.c6": "Built-in 10-Chapter Bilingual CMS Guide, own 2FA & signed-in devices",
      "roles.a_tag": "FULL CONTROL",
      "roles.a_title": "Architecture, AI Studio & Security.",
      "roles.a_desc": "Complete control over modules, themes, add-on display placement, notifications, backups, and security audit logs.",
      "roles.a1": "White-Label Client Brand Name & Client Structure Lock",
      "roles.a2": "Active Website Modules & Custom Blog Label / URL Slug",
      "roles.a3": "Theme Studio, Draft Live Preview & Add-on Placement",
      "roles.a4": "AI Studio (Themes & Add-ons) + External API Tokens (MCP/REST)",
      "roles.a5": "Users, 2FA Reset, Custom Admin Login URL & Security Audit Log",
      "roles.a6": "SMTP / Telegram Bot, Daily Auto-Backup, Restore & DB Updates",
      "dl.title": "Upload to cPanel. Open /install. Done.",
      "dl.sub": "Pre-built production ZIPs with --no-dev dependencies and root .htaccess included.",
      "dl.fresh_tag": "FRESH INSTALL",
      "dl.fresh_t": "mudah-cms-1.1.8.zip",
      "dl.fresh_d": "For new websites. Extract directly into public_html, set PHP 8.3+, and visit yourdomain.com/install.",
      "dl.fresh_btn": "Download Fresh ZIP (9.8 MB)",
      "dl.upg_tag": "SAFE UPGRADE",
      "dl.upg_t": "mudah-cms-1.1.8-upgrade.zip",
      "dl.upg_d": "For existing Mudah CMS sites. Keeps your .env, database.sqlite, uploads, and your own themes and add-ons (the built-in ones are updated). From v1.1.4, later updates install with one click in System & Backup.",
      "dl.upg_btn": "Download Upgrade ZIP (9.8 MB)",
      "docs.wiki": "User Guide & Tutorials →",
      "docs.cpanel": "cPanel Install Guide →",
      "docs.features": "Full Feature Reference →",
      "docs.releases": "Release Notes →",
      "docs.changelog": "What's New →",
      "docs.upgrade": "Upgrades & One-Click Updates →",
      "demo.title": "See Mudah CMS in action.",
      "demo.sub": "A 2-minute walkthrough (install, page editing, landing, link-in-bio, gallery and shop pages, backups and the client panel) and real desktop captures of the Public Site, Super Admin, Visual Page Builder, AI Studio, and White-Label Client Panel.",
      "demo.video_label": "VIDEO WALKTHROUGH — 2 MIN",
      "shot.home": "Public Site",
      "shot.admin": "Super Admin",
      "shot.builder": "Page Builder",
      "shot.ai": "AI Studio",
      "shot.client": "Client Panel"
    },
    ms: {
      "nav.showcase": "Demo",
      "nav.arch": "Seni Bina",
      "nav.features": "Modul",
      "nav.roles": "White-Label",
      "nav.deploy": "Pasang",
      "nav.guide": "Panduan",
      "nav.download": "Muat Turun",
      "hero.meta": "LARAVEL 13 · SQLITE · SIFAR NPM · APACHE-2.0",
      "hero.title": "CMS kalis ralat yang dibina untuk serahan klien sebenar.",
      "hero.lead": "Lancar laman web klien di shared hosting cPanel tanpa MySQL, Node.js, atau plugin rapuh. Visual Page Builder, Panel Klien White-Label, dan AI Studio bersandbox dalam satu ZIP 9.8 MB.",
      "hero.dl": "Muat Turun ZIP v1.1.8",
      "hero.source": "Lihat Kod Sumber",
      "m.sections": "Seksyen Builder Modular",
      "m.blueprints": "Starter Blueprints Satu Klik",
      "m.npm": "Langkah Build npm Diperlukan",
      "m.lang": "Pariti Dwibahasa 100%",
      "arch.title": "Direka supaya tiada apa yang rosak di produksi.",
      "arch.sub": "Setiap tema, add-on, dan janaan AI melalui analisis statik yang ketat sebelum disimpan ke pelayan.",
      "a1.t": "Enjin Tema Zero-PHP",
      "a1.d": "Tema hanya mengandungi theme.json, templates/*.html, dan aset statik. Fallback themes/starter yang dilindungi menjamin sifar white-screen. Empat tema terbina: Starter, Editorial, Storefront dan Showcase.",
      "a2.t": "Add-on Zero-PHP & Zero-JS",
      "a2.d": "Add-on dihadkan kepada addon.json, template.html, dan style.css. Disahkan oleh ExtensionSecurityScanner & SafeTemplateEngine.",
      "a3.t": "Pengesahan, 2FA & CSP Diperkukuh",
      "a3.d": "TOTP RFC 6238 PHP tulen dengan QR SVG tempatan, OTP Email/Telegram, 8 kod pemulihan, sekatan brute-force 5 cubaan, URL admin tersuai, Content Security Policy ketat berasaskan nonce, dan rahsia disulitkan.",
      "feat.title": "Lengkap terbina, sifar beban plugin.",
      "feat.sub": "Aktifkan hanya modul yang diperlukan klien dari tetapan Super Admin.",
      "f1.t": "Visual Section Page Builder",
      "f1.d": "23 seksyen modular, 6 blueprint, kawalan header/footer setiap halaman, Menu Header, dan Penyesuai Footer Lengkap.",
      "f2.t": "AI Studio & Penyambung MCP",
      "f2.d": "Jana tema & add-on melalui kunci Gemini/OpenAI sendiri (BYOK), format copy-paste, atau ejen AI luar melalui REST & MCP JSON-RPC 2.0 dengan token yang tamat tempoh dan boleh dihadkan kepada tema tertentu.",
      "f3.t": "E-Dagang & Pesanan",
      "f3.d": "WhatsApp Checkout dan DuitNow QR / Pindahan Bank, kiraan stok dengan amaran stok rendah, halaman status pesanan peribadi dan resit e-mel untuk pembeli, serta eksport CSV.",
      "f4.t": "Blog, SEO & Gambar Pantas",
      "f4.d": "Editor WYSIWYG Vanilla tulen, label dan URL slug blog tersuai, sitemap.xml automatik, tag perkongsian Open Graph, dan salinan gambar WebP lebih kecil untuk telefon.",
      "f5.t": "Borang, Bio Links & Galeri",
      "f5.d": "Pembina Medan Borang Hubungi, Peti Masuk Borang, halaman Link-in-Bio, Statistik Pelawat, dan Galeri dengan Lightbox papan kekunci.",
      "f6.t": "Amaran Email & Bot Telegram",
      "f6.d": "Notifikasi kalis ralat melalui cPanel sendmail, SMTP tersuai, atau Bot Telegram untuk pesanan, stok rendah, borang, OTP, sekatan keselamatan, dan versi baharu. Telegram disambung dengan beberapa klik, tanpa perlu mencari Chat ID.",
      "roles.title": "Direka untuk freelancer menyerahkan web kepada klien.",
      "roles.sub": "Simpan kawalan teknikal di Super Admin. Berikan klien ruang kerja white-label yang bersih dengan pilihan kunci struktur.",
      "roles.tab_client": "Panel Klien / Editor",
      "roles.tab_admin": "Super Admin / Pembangun",
      "roles.c_tag": "MESRA WHITE-LABEL",
      "roles.c_title": "Jenama agensi anda, sifar kekusutan teknikal.",
      "roles.c_desc": "Super Admin boleh menetapkan nama jenama Panel Klien tersuai (lalai: Mudah CMS) dan mengunci struktur halaman supaya klien hanya sunting teks & gambar dengan selamat.",
      "roles.c1": "Visual Page Builder (sunting teks/gambar; struktur boleh dikunci)",
      "roles.c2": "Halaman, Kawalan Menu Header, Artikel & Editor WYSIWYG",
      "roles.c3": "Pustaka Media, Bio Links, Galeri & Tetapan Paparan",
      "roles.c4": "Produk, Pesanan, Peti Masuk Borang, Medan Borang Tersuai & Eksport CSV",
      "roles.c5": "Token Reka Bentuk, Praset Mood, Fon & Penyesuai Footer",
      "roles.c6": "Panduan CMS 10-Bab Dwibahasa, 2FA sendiri & senarai peranti log masuk",
      "roles.a_tag": "KAWALAN PENUH",
      "roles.a_title": "Seni Bina, AI Studio & Keselamatan.",
      "roles.a_desc": "Kawalan penuh ke atas modul, tema, kedudukan paparan add-on, notifikasi, sandaran, dan log audit keselamatan.",
      "roles.a1": "Nama Jenama White-Label Klien & Kunci Struktur Klien",
      "roles.a2": "Modul Laman Web Aktif & Label / URL Slug Blog Tersuai",
      "roles.a3": "Theme Studio, Pratonton Draf & Kedudukan Add-on",
      "roles.a4": "AI Studio (Tema & Add-on) + Token API Luar (MCP/REST)",
      "roles.a5": "Pengguna, Tetap Semula 2FA, URL Log Masuk Admin Tersuai & Log Audit Keselamatan",
      "roles.a6": "SMTP / Bot Telegram, Sandaran Automatik Harian, Pemulihan & Kemas Kini DB",
      "dl.title": "Muat naik ke cPanel. Buka /install. Siap.",
      "dl.sub": "ZIP produksi sedia guna dengan kebergantungan --no-dev dan fail .htaccess akar disertakan.",
      "dl.fresh_tag": "PEMASANGAN BARU",
      "dl.fresh_t": "mudah-cms-1.1.8.zip",
      "dl.fresh_d": "Untuk laman web baru. Ekstrak terus ke public_html, tetapkan PHP 8.3+, dan layari domainanda.com/install.",
      "dl.fresh_btn": "Muat Turun ZIP Fresh (9.8 MB)",
      "dl.upg_tag": "NAIK TARAF SELAMAT",
      "dl.upg_t": "mudah-cms-1.1.8-upgrade.zip",
      "dl.upg_d": "Untuk laman Mudah CMS sedia ada. Mengekalkan .env, database.sqlite, muat naik, serta tema dan add-on anda sendiri (yang terbina dikemas kini). Mulai v1.1.4, kemas kini seterusnya dipasang dengan satu klik dalam Sistem & Sandaran.",
      "dl.upg_btn": "Muat Turun ZIP Upgrade (9.8 MB)",
      "docs.wiki": "Panduan Pengguna & Tutorial →",
      "docs.cpanel": "Panduan Pasang cPanel →",
      "docs.features": "Rujukan Ciri Penuh →",
      "docs.releases": "Nota Keluaran →",
      "docs.changelog": "Apa Yang Baharu →",
      "docs.upgrade": "Naik Taraf & Kemas Kini Satu Klik →",
      "demo.title": "Lihat Mudah CMS beraksi.",
      "demo.sub": "Tontonan 2 minit (pemasangan, suntingan halaman, halaman landing, link-in-bio, galeri dan kedai, sandaran serta panel klien) dan paparan skrin sebenar Laman Awam, Super Admin, Visual Page Builder, AI Studio, dan Panel Klien White-Label.",
      "demo.video_label": "VIDEO PANDUAN — 2 MINIT",
      "shot.home": "Laman Awam",
      "shot.admin": "Super Admin",
      "shot.builder": "Page Builder",
      "shot.ai": "AI Studio",
      "shot.client": "Panel Klien"
    }
  };

  // Theme Toggle (Dark / Light)
  var themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme") || "dark";
      var next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("mudahcms_theme", next); } catch (e) {}
    });
  }

  // Language Switcher
  function setLang(lang) {
    var d = dict[lang] || dict.en;
    document.documentElement.lang = lang;
    var els = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < els.length; i++) {
      var k = els[i].getAttribute("data-i18n");
      if (d[k]) els[i].textContent = d[k];
    }
    var links = document.querySelectorAll("[data-href-" + lang + "]");
    for (var h = 0; h < links.length; h++) {
      links[h].href = links[h].getAttribute("data-href-" + lang);
    }
    var btns = document.querySelectorAll("[data-lang]");
    for (var j = 0; j < btns.length; j++) {
      btns[j].classList.toggle("active", btns[j].getAttribute("data-lang") === lang);
    }
    try { localStorage.setItem("mudahcms_lang", lang); } catch (e) {}
  }

  var langBtns = document.querySelectorAll("[data-lang]");
  for (var i = 0; i < langBtns.length; i++) {
    langBtns[i].addEventListener("click", function () {
      setLang(this.getAttribute("data-lang"));
    });
  }
  try {
    if (localStorage.getItem("mudahcms_lang") === "ms") setLang("ms");
  } catch (e) {}

  // Newest version: ask GitHub for the latest release and update the version, sizes and download links.
  // The numbers written in index.html and the lists above stay as they are if GitHub doesn't answer.
  function showLatestRelease(release) {
    var version = /^v(\d+\.\d+\.\d+)$/.exec(release.tag_name || "");
    var zip = null, hasUpgrade = false;
    (release.assets || []).forEach(function (file) {
      if (version && file.name === "mudah-cms-" + version[1] + ".zip") zip = file;
      if (version && file.name === "mudah-cms-" + version[1] + "-upgrade.zip") hasUpgrade = true;
    });
    if (!zip || !hasUpgrade || !(zip.size > 0)) return;

    var writtenVersion = document.querySelector(".ver-tag").textContent.trim();
    var writtenSize = /[\d.]+ MB/.exec(document.querySelector(".spec-size").textContent)[0];
    var size = (zip.size / 1048576).toFixed(1) + " MB";
    function current(text) {
      return text.split(writtenVersion).join(version[1]).split(writtenSize).join(size);
    }

    ["en", "ms"].forEach(function (lang) {
      Object.keys(dict[lang]).forEach(function (key) { dict[lang][key] = current(dict[lang][key]); });
    });
    // Only elements that hold plain text, so formatting inside longer ones is left alone.
    document.querySelectorAll("[data-i18n], .ver-tag, .spec-size, .demo-url, .ver-link").forEach(function (el) {
      if (!el.children.length && current(el.textContent) !== el.textContent) el.textContent = current(el.textContent);
    });
    document.querySelectorAll('a[href*="/MudahCMS/releases/"]').forEach(function (link) {
      link.href = current(link.getAttribute("href"));
    });
  }

  if (window.fetch && window.AbortController) {
    var stop = new AbortController();
    var timer = setTimeout(function () { stop.abort(); }, 5000);
    fetch("https://api.github.com/repos/dhiyafaris/MudahCMS/releases/latest", { signal: stop.signal })
      .then(function (response) { return response.ok ? response.json() : {}; })
      .then(showLatestRelease)
      .catch(function () { /* No answer: the written version stays. */ })
      .then(function () { clearTimeout(timer); });
  }

  // Role Tabs
  var tabBtns = document.querySelectorAll(".tab-btn");
  for (var t = 0; t < tabBtns.length; t++) {
    tabBtns[t].addEventListener("click", function () {
      var target = this.getAttribute("data-tab");
      for (var x = 0; x < tabBtns.length; x++) {
        var active = tabBtns[x] === this;
        tabBtns[x].classList.toggle("active", active);
        tabBtns[x].setAttribute("aria-selected", active ? "true" : "false");
      }
      var panels = document.querySelectorAll(".tab-panel");
      for (var p = 0; p < panels.length; p++) {
        panels[p].classList.toggle("active", panels[p].id === "tab-" + target);
      }
    });
  }

  // Screenshot Gallery Tabs
  var shotBtns = document.querySelectorAll(".shot-btn");
  var shotImg = document.getElementById("shotPreview");
  var shotCap = document.getElementById("shotCaption");
  if (shotBtns.length && shotImg && shotCap) {
    for (var s = 0; s < shotBtns.length; s++) {
      shotBtns[s].addEventListener("click", function () {
        for (var y = 0; y < shotBtns.length; y++) {
          shotBtns[y].classList.toggle("active", shotBtns[y] === this);
        }
        shotImg.src = this.getAttribute("data-shot");
        var lang = document.documentElement.lang === "ms" ? "ms" : "en";
        shotCap.textContent = this.getAttribute("data-caption-" + lang) || "";
      });
    }
  }

  // Mobile Menu
  var menuBtn = document.getElementById("menuToggle");
  var nav = document.getElementById("mainNav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    var navLinks = nav.querySelectorAll("a");
    for (var l = 0; l < navLinks.length; l++) {
      navLinks[l].addEventListener("click", function () {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    }
  }
})();
