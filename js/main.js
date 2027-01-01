/* =========================================================
   Portfolio — rendering + interactions
   Content lives in js/data.js; you shouldn't need to edit this.
   ========================================================= */
(() => {
  const D = window.PORTFOLIO || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ICONS = {
    play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
    prev: '<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>',
    instagram: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>',
    youtube: '<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor"/></svg>',
    vimeo: '<svg viewBox="0 0 24 24"><path d="M3 8.5l1.2 1.5s2-1.6 2.6-.8c.6.8 2.4 9.4 4.2 9.4 1.8 0 6.6-6.4 8-10.2 1-2.8-1.4-4.6-4.6-1.8 1.6-.8 3 .4 1.6 2.6-1.4 2.2-2.8 3.8-3.4 3.8-.6 0-1.6-5.6-2.6-7.6C8.8 3.2 3 8.5 3 8.5z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24"><path d="M6.5 10v8M6.5 6.5v.01M11 18v-8M11 13.5c0-2 1.3-3.5 3.2-3.5S17.5 11.3 17.5 13.5V18"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.2 4.4 5 4.6"/></svg>',
    behance: '<svg viewBox="0 0 24 24"><path d="M3 6h5a3 3 0 0 1 0 6H3zM3 12h5.5a3 3 0 0 1 0 6H3zM14.5 14.5h7a3.5 3.5 0 1 0-1 2.6M15 7h5"/></svg>',
    facebook: '<svg viewBox="0 0 24 24"><path d="M14 21v-8h3l.5-3.5H14V7.6c0-1 .4-1.6 1.7-1.6h1.9V3a20 20 0 0 0-2.8-.2C12.4 2.8 11 4.3 11 7v2.5H8V13h3v8"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.8 7l8.2 6.2L20.2 7"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24"><path d="M3.5 20.5l1.2-4.3a8.5 8.5 0 1 1 3.2 3.1z"/><path d="M9.2 7.6c-.5 0-1 .6-1 1.4 0 2.6 3.3 6.1 6.3 6.1.8 0 1.5-.5 1.5-1.1 0-.3-1.5-1-1.8-1-.4 0-.7.7-1 .7-.9 0-2.8-1.9-2.8-2.8 0-.3.7-.6.7-1s-.7-1.9-1-2.2z" fill="currentColor" stroke="none"/></svg>'
  };

  /* placeholder gradient until a real thumbnail is added */
  const ph = (hue = 0) =>
    `--ph:radial-gradient(90% 70% at 28% 22%, hsl(${hue} 55% 62% / .85), transparent 62%),` +
    `radial-gradient(70% 60% at 85% 90%, hsl(${(hue + 35) % 360} 60% 45% / .6), transparent 60%),` +
    `linear-gradient(160deg, hsl(${hue} 30% 22%), hsl(${(hue + 30) % 360} 30% 7%))`;

  const media = (src, label, hue, preview) => {
    const img = src ? `<img src="${esc(src)}" alt="${esc(label)}" loading="lazy" onerror="this.parentNode.classList.add('is-empty')">` : "";
    const vid = preview ? `<video src="${esc(preview)}" muted loop playsinline preload="none"></video>` : "";
    return `<div class="media${src ? "" : " is-empty"}" data-label="${esc(label)}" style="${ph(hue)}">${img}${vid}</div>`;
  };

  /* ---------- simple bindings ---------- */
  $$("[data-bind]").forEach((el) => { if (D[el.dataset.bind]) el.textContent = D[el.dataset.bind]; });
  /* hero line: split at "|" so phones can break it cleanly between two services */
  if (D.role) $("#heroRole").innerHTML = D.role.split("|").map((r) => `<span>${esc(r.trim())}</span>`).join('<i aria-hidden="true"> | </i>');
  if (D.name) document.title = `${D.name} | AI Commercials | AI Medical Animation | AI Long Form Video`;
  $$("[data-email-link]").forEach((a) => (a.href = `mailto:${D.email || ""}`));
  /* WhatsApp click-to-chat: wa.me opens the app on phones, and on desktop
     offers the WhatsApp desktop app or WhatsApp Web. */
  const waNum = String(D.whatsapp || "").replace(/\D/g, "");
  const waUrl = waNum ? `https://wa.me/${waNum}${D.whatsappMessage ? `?text=${encodeURIComponent(D.whatsappMessage)}` : ""}` : "";
  const waPretty = /^880\d{10}$/.test(waNum) ? `+880 ${waNum.slice(3, 7)}-${waNum.slice(7)}` : `+${waNum}`;
  $$("[data-whatsapp-link]").forEach((a) => {
    if (!waUrl) return (a.closest("[data-wa-wrap]") || a).remove();
    a.href = waUrl;
    $$("[data-wa-icon]", a).forEach((i) => (i.innerHTML = ICONS.whatsapp));
    $$("[data-whatsapp-number]", a).forEach((n) => (n.textContent = waPretty));
  });
  $("#year").textContent = new Date().getFullYear();
  // e.g. "Watch showreel" stays hidden until its link is added in data.js
  $$("[data-video-key]").forEach((b) => { if (!D[b.dataset.videoKey]) b.hidden = true; });

  const socialHTML = Object.entries({ ...(D.socials || {}), whatsapp: waUrl })
    .filter(([, url]) => url)
    .map(([k, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener" aria-label="${esc(k)}">${ICONS[k] || esc(k[0])}</a>`)
    .join("");
  $$("[data-socials]").forEach((el) => (el.innerHTML = socialHTML));

  /* ---------- about ---------- */
  $("#aboutCopy").innerHTML = (D.about || []).map((p) => `<p>${esc(p)}</p>`).join("");
  // each tool is either a plain name or { name, logo }
  $("#tools").innerHTML = (D.tools || []).map((t) => {
    const name = typeof t === "string" ? t : t.name;
    const logo = typeof t === "string" ? "" : t.logo;
    const icon = logo ? `<img class="tools__logo" src="${esc(logo)}" alt="" width="16" height="16" loading="lazy">` : "";
    return `<li>${icon}${esc(name)}</li>`;
  }).join("");

  /* ---------- client brands: logo if given, otherwise a clean wordmark ---------- */
  const clients = D.clients || [];
  if (!clients.length) $(".clients").remove();
  else {
    const items = clients.map((c) => `<li>${c.logo
      ? `<img src="${esc(c.logo)}" alt="${esc(c.name)}" loading="lazy">`
      : `<span>${esc(c.name)}</span>`}</li>`).join("");
    // the list runs twice in a row so the right-to-left scroll loops without a gap
    $("#clients").innerHTML = items;
    $("#clientsClone").innerHTML = items;
    const setSpeed = () => {
      const w = $("#clients").getBoundingClientRect().width;
      if (w) $(".clients__track").style.setProperty("--marquee-dur", `${Math.round(w / 70)}s`); // ~70px per second
    };
    setSpeed();
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(setSpeed);
    window.addEventListener("resize", setSpeed);
  }
  $("#facts").innerHTML = (D.facts || []).map((f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join("");

  /* ---------- AI TVC carousels ---------- */
  const vcard = (it) => `
    <article class="vcard vcard--${it.format === "h" ? "h" : "v"}" data-video="${esc(it.video)}" data-mp4="${esc(it.mp4)}" data-poster="${esc(it.thumb)}" data-orient="${it.format === "h" ? "h" : "v"}" tabindex="0" role="button" aria-label="Play ${esc(it.title)}">
      ${media(it.thumb, it.title, it.hue, it.preview)}
      <span class="play">${ICONS.play}</span>
      <div class="vcard__info"><span class="vcard__tag">${esc(it.tag)}</span><h4>${esc(it.title)}</h4></div>
    </article>`;

  const carouselRows = (groups) => (groups || []).map((g) => `
    <div class="sub reveal">
      <h3 class="sub__title">${esc(g.group)}</h3>
      <div class="carousel">
        <button class="round-btn prev" aria-label="Previous">${ICONS.prev}</button>
        <div class="carousel__track">${g.items.map(vcard).join("")}</div>
        <button class="round-btn next" aria-label="Next">${ICONS.next}</button>
      </div>
    </div>`).join("");

  $("#tvcGroups").innerHTML = carouselRows(D.tvc);

  /* AI medical animation uses the same rows; drop the section (and its menu links) when empty */
  if ((D.medical || []).length || (D.animation || []).some((g) => g.items && g.items.length)) {
    $("#animationGroups").innerHTML = carouselRows(D.animation);
  } else {
    $("#animation")?.remove();
    $$('a[href="#animation"]').forEach((a) => a.remove());
  }

  $$(".carousel").forEach((c) => {
    const track = $(".carousel__track", c);
    const prev = $(".prev", c), next = $(".next", c);
    const update = () => {
      const max = track.scrollWidth - track.clientWidth - 2;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max;
    };
    prev.onclick = () => track.scrollBy({ left: -track.clientWidth * 0.8 });
    next.onclick = () => track.scrollBy({ left: track.clientWidth * 0.8 });
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  });

  /* hover preview clips */
  $$(".vcard").forEach((card) => {
    const v = $("video", card);
    if (!v) return;
    card.addEventListener("mouseenter", () => { v.play().then(() => card.classList.add("is-previewing")).catch(() => {}); });
    card.addEventListener("mouseleave", () => { v.pause(); card.classList.remove("is-previewing"); });
  });

  /* ---------- commercial cases ---------- */
  const caseCard = (c) => {
    const frames = c.frames && c.frames.length ? c.frames : [{ hue: 0 }];
    const multi = frames.length > 1;
    return `
    <article class="case reveal">
      <div class="case__head"><h3 class="case__title">${esc(c.client)}</h3><span class="case__type">${esc(c.type)}</span></div>
      <div class="case__media" data-video="${esc(c.video)}" data-mp4="${esc(c.mp4)}" data-poster="${esc(frames[0].thumb)}" data-orient="h" tabindex="0" role="button" aria-label="Play ${esc(c.client)}">
        <div class="case__slides">${frames.map((f) => `<div class="case__slide">${media(f.thumb, c.client, f.hue)}</div>`).join("")}</div>
        <span class="play">${ICONS.play}</span>
        ${multi ? `<button class="round-btn prev" aria-label="Previous frame">${ICONS.prev}</button><button class="round-btn next" aria-label="Next frame">${ICONS.next}</button>` : ""}
      </div>
      <p class="case__desc">${esc(c.desc)}</p>
      <dl class="case__meta">${Object.entries(c.meta || {}).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    </article>`;
  };
  $("#cases").innerHTML = (D.commercials || []).map(caseCard).join("");
  if ($("#medicalCases")) $("#medicalCases").innerHTML = (D.medical || []).map(caseCard).join("");

  $$(".case__media").forEach((m) => {
    const slides = $(".case__slides", m);
    const count = slides.children.length;
    let i = 0;
    const go = (d) => { i = (i + d + count) % count; slides.style.transform = `translateX(-${i * 100}%)`; };
    $$(".round-btn", m).forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); go(b.classList.contains("next") ? 1 : -1); }));
  });

  /* ---------- long-form banner ---------- */
  const banner = $("#banner");
  const films = D.longform || [];
  $(".banner__slides", banner).innerHTML = films.map((f, i) => `
    <div class="banner__slide${i === 0 ? " is-active" : ""}">
      ${media(f.thumb, f.title, f.hue)}
      <div class="banner__overlay">
        <div><span class="banner__meta">${esc(f.meta)}</span><h3>${esc(f.title)}</h3><p>${esc(f.desc)}</p></div>
        <button class="pill" data-video="${esc(f.video)}" data-mp4="${esc(f.mp4)}" data-poster="${esc(f.thumb)}" data-orient="h">${ICONS.play} Watch film</button>
      </div>
    </div>`).join("");
  const dots = $(".banner__dots", banner);
  dots.innerHTML = films.map((_, i) => `<button aria-label="Film ${i + 1}"${i === 0 ? ' class="is-active"' : ""}></button>`).join("");
  let cur = 0, timer;
  const show = (n) => {
    cur = (n + films.length) % films.length;
    $$(".banner__slide", banner).forEach((s, i) => s.classList.toggle("is-active", i === cur));
    $$("button", dots).forEach((d, i) => d.classList.toggle("is-active", i === cur));
  };
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const auto = () => {
    clearInterval(timer);
    if (calm.matches) return;
    // stays on the same film while its video is open
    timer = setInterval(() => { if (!$("#lightbox").classList.contains("is-open")) show(cur + 1); }, 7000);
  };
  $(".banner__prev", banner).onclick = () => { show(cur - 1); auto(); };
  $(".banner__next", banner).onclick = () => { show(cur + 1); auto(); };
  $$("button", dots).forEach((d, i) => (d.onclick = () => { show(i); auto(); }));
  banner.addEventListener("mouseenter", () => clearInterval(timer));
  banner.addEventListener("mouseleave", auto);
  // phones: swipe left / right to change film
  let sx = 0, sy = 0;
  banner.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  banner.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (films.length < 2 || Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    show(cur + (dx < 0 ? 1 : -1)); auto();
  }, { passive: true });
  if (films.length > 1) auto(); else $$(".round-btn, .banner__dots", banner).forEach((el) => (el.style.display = "none"));

  /* ---------- process ---------- */
  $("#processList").innerHTML = (D.process || []).map((s, i) => `
    <div class="step reveal">
      <span class="step__num">${String(i + 1).padStart(2, "0")}</span>
      <div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>
    </div>`).join("");

  /* ---------- video lightbox ---------- */
  const lb = $("#lightbox");
  const frame = $(".lightbox__frame", lb);
  const embed = (url) => {
    let m;
    if ((m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/)))
      return `<iframe src="https://www.youtube.com/embed/${m[1]}?autoplay=1&rel=0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    if ((m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/)))
      return `<iframe src="https://player.vimeo.com/video/${m[1]}?autoplay=1" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    if ((m = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/)))
      return `<iframe src="https://drive.google.com/file/d/${m[1]}/preview" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
    return "";
  };
  const showEmbed = (url) => {
    frame.classList.toggle("is-drive", /drive\.google\.com/.test(url));
    frame.innerHTML = embed(url);
  };
  /* plain <video>: the phone's own player, starts on the first tap.
     If the file can't be loaded, the original link is used instead. */
  const showFile = (src, poster, fallback) => {
    const v = document.createElement("video");
    v.controls = v.autoplay = v.playsInline = true;
    v.preload = "auto";
    if (poster) v.poster = poster;
    v.addEventListener("error", () => { if (v.isConnected && fallback && embed(fallback)) showEmbed(fallback); });
    v.src = src;
    frame.replaceChildren(v);
    v.play().catch(() => {}); // blocked autoplay just leaves the play button
  };
  let clearTimer;
  const openVideo = (url, orient, mp4, poster) => {
    clearTimeout(clearTimer);
    frame.classList.remove("is-drive");
    frame.classList.toggle("is-vertical", orient === "v");
    if (mp4) showFile(mp4, poster, url);
    else if (url && embed(url)) showEmbed(url);
    else if (url) showFile(url, poster);
    else frame.innerHTML = `<div class="lightbox__msg"><p>This video is coming soon.</p></div>`;
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };
  const closeVideo = () => {
    $("video", frame)?.pause();
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    clearTimer = setTimeout(() => (frame.innerHTML = ""), 350);
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-video], [data-video-key]");
    if (!t) return;
    e.preventDefault();
    const url = t.dataset.videoKey ? D[t.dataset.videoKey] : t.dataset.video;
    openVideo(url || "", t.dataset.orient, t.dataset.mp4, t.dataset.poster);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeVideo();
    if ((e.key === "Enter" || e.key === " ") && e.target.matches(".vcard, .case__media")) { e.preventDefault(); e.target.click(); }
  });
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.closest(".lightbox__close")) closeVideo(); });

  /* ---------- nav: scroll state, active link, mobile menu ---------- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const burger = $("#burger");
  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  burger.onclick = () => setMenu(!document.body.classList.contains("menu-open"));
  $$("#navLinks a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  // tap outside the menu, or press Escape, to close it
  document.addEventListener("click", (e) => { if (!e.target.closest("#nav")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("menu-open")) { setMenu(false); burger.focus(); }
  });

  const links = $$("#navLinks a");
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${en.target.id}`));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach((s) => spy.observe(s));

  /* ---------- contact form popup ----------
     With D.formKey (a free Web3Forms access key) the message is sent straight
     to your inbox. Without it, the form opens the visitor's email app instead. */
  const modal = $("#cmodal");
  const form = $("#cform");
  const status = $(".cform__status", modal);
  const sendBtn = $(".cform__send", modal);
  const body = $(".cmodal__body", modal);
  const done = $(".cmodal__done", modal);
  const mailto = (subject = "", text = "") =>
    `mailto:${D.email || ""}${subject || text ? `?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}` : ""}`;
  let lastFocus = null;

  const direct = $("[data-email-direct]", modal);
  direct.href = mailto();
  direct.textContent = D.email || "";

  const setStatus = (msg = "", isError = false) => {
    status.textContent = msg;
    status.classList.toggle("is-error", isError);
  };
  const openForm = () => {
    lastFocus = document.activeElement;
    body.hidden = false; done.hidden = true; setStatus();
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    // phones: don't pop the keyboard up straight away
    setTimeout(() => (matchMedia("(hover: hover)").matches ? form.elements.name : $(".cmodal__panel", modal)).focus(), 60);
  };
  const closeForm = () => {
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  };

  $$("[data-email-link]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); openForm(); }));
  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.closest(".cmodal__close, .cmodal__ok")) closeForm();
  });
  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-open")) return;
    if (e.key === "Escape") return closeForm();
    if (e.key !== "Tab") return;
    // keep keyboard focus inside the popup
    const f = $$("button, a[href], input:not(.cform__hp), textarea", modal).filter((el) => el.offsetParent);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  const copyBtn = $(".cmodal__copy", modal);
  copyBtn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(D.email || ""); copyBtn.textContent = "Copied ✓"; }
    catch { getSelection().selectAllChildren(direct); copyBtn.textContent = "Press Ctrl+C"; }
    setTimeout(() => (copyBtn.textContent = "Copy"), 2200);
  });

  $$("input, textarea", form).forEach((el) => el.addEventListener("input", () => el.closest(".cform__field")?.classList.remove("is-invalid")));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fields = ["name", "email", "message"].map((n) => form.elements[n]);
    fields.forEach((el) => { el.value = el.value.trim(); el.closest(".cform__field").classList.toggle("is-invalid", !el.checkValidity()); });
    const bad = fields.find((el) => !el.checkValidity());
    if (bad) {
      setStatus(bad.name === "email" && bad.value ? "Please enter a valid email address." : "Please fill in your name, email and message.", true);
      return bad.focus();
    }
    const [name, email, message] = fields.map((el) => el.value);
    const subject = `New project enquiry from ${name}`;

    if (!D.formKey) {
      // no form service yet → hand the message to the visitor's email app
      location.href = mailto(subject, `${message}\n\n${name}\n${email}`);
      return setStatus("Opening your email app… If nothing opens, email me directly below.");
    }

    sendBtn.disabled = true;
    $("span", sendBtn).textContent = "Sending…";
    setStatus();
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: D.formKey, subject, from_name: `${D.name || "Portfolio"} website`,
          name, email, message, botcheck: form.elements.botcheck.checked
        })
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || out.success === false) throw new Error(out.message || res.status);
      form.reset();
      $("[data-done-name]", done).textContent = `, ${name.split(" ")[0]}`;
      body.hidden = true; done.hidden = false;
      $(".cmodal__ok", done).focus();
    } catch {
      setStatus("Sorry, the message couldn't be sent. Please email me directly below.", true);
    } finally {
      sendBtn.disabled = false;
      $("span", sendBtn).textContent = "Send message";
    }
  });

  /* ---------- floating contact: email ⇄ WhatsApp every 3s ----------
     Visible from page load, hidden over the footer. Switching pauses while
     the pointer or keyboard focus is on it, so a click never lands on the
     wrong channel. */
  const cf = $("#cfloat");
  const hasMail = !!D.email;
  if (!hasMail && !waUrl) cf.remove();
  else {
    $("[data-cf-mail]", cf).innerHTML = ICONS.mail;
    $("[data-cf-wa]", cf).innerHTML = ICONS.whatsapp;
    const label = $(".cfloat__label", cf);
    let mode = hasMail ? "mail" : "wa";
    const apply = () => {
      const wa = mode === "wa";
      cf.classList.toggle("is-wa", wa);
      cf.href = wa ? waUrl : mailto();
      if (wa) { cf.target = "_blank"; cf.rel = "noopener"; } else { cf.removeAttribute("target"); cf.removeAttribute("rel"); }
      label.textContent = wa ? "Chat on WhatsApp" : "Email me";
      cf.setAttribute("aria-label", wa ? "Chat on WhatsApp" : "Send me an email");
    };
    apply();

    let timer = null, hover = false, touchHold = false;
    const busy = () => hover || touchHold || cf.matches(":focus-visible") || document.body.classList.contains("modal-open") || document.hidden;
    const schedule = () => {
      clearTimeout(timer);
      if (!hasMail || !waUrl) return;
      timer = setTimeout(() => {
        if (!busy()) { mode = mode === "mail" ? "wa" : "mail"; apply(); }
        schedule();
      }, 3000);
    };
    // real mouse only: touch "hover" can stick after a tap
    cf.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") hover = true; });
    cf.addEventListener("pointerleave", () => { if (hover) { hover = false; schedule(); } });
    cf.addEventListener("blur", schedule);
    cf.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse") return;
      touchHold = true;
      setTimeout(() => { touchHold = false; }, 1200);
    });
    cf.addEventListener("click", (e) => {
      if (mode === "mail") { e.preventDefault(); openForm(); }
    });

    let footerInView = false;
    const show = () => cf.classList.toggle("is-visible", !footerInView);
    new IntersectionObserver(([en]) => { footerInView = en.isIntersecting; show(); }).observe($(".footer"));
    setTimeout(show, 400);
    schedule();
  }

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 80}ms`; io.observe(el); });
})();
