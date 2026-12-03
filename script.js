(() => {
  const data = window.SITE_CONTENT;
  if (!data) { console.error("No se encontró content.js / SITE_CONTENT"); return; }
  document.querySelectorAll("[data-brand]").forEach(el => el.textContent = data.brand || "Venezuela mineral");
  const intro = document.querySelector("[data-hero-intro]");
  if (intro) intro.textContent = data.heroIntro || "";
  const source = document.querySelector("[data-source]");
  if (source) source.textContent = data.source || "";
  const hero = document.querySelector("[data-hero-image]");
  if (hero) {
    hero.src = data.heroImage || "assets/referencia.png";
    hero.onerror = () => { hero.onerror = null; hero.src = "assets/referencia.png"; };
  }
  const cards = document.getElementById("mineral-cards");
  if (cards) cards.innerHTML = (data.minerals || []).map((m, i) => `
    <article class="mineral-card" id="mineral-${i+1}">
      <img class="mineral-thumb" src="${m.image || 'assets/minerales-hero.jpg'}" alt="${m.name}" loading="lazy" onerror="this.onerror=null;this.src='assets/minerales-hero.jpg'">
      <div class="mineral-card-content"><span class="symbol">${m.symbol}</span><h3>${m.name}</h3><p class="type">${m.type}</p><p class="desc">${m.description}</p><button class="detail-btn" type="button" aria-expanded="false">Ver detalles +</button><div class="card-source"><b>CONTEXTO</b>${m.source}</div></div>
    </article>`).join("");
  cards?.querySelectorAll(".detail-btn").forEach(btn => btn.addEventListener("click", () => {
    const article = btn.closest(".mineral-card");
    const source = article.querySelector(".card-source");
    const open = source.classList.toggle("expanded");
    btn.textContent = open ? "Ocultar detalles −" : "Ver detalles +";
    btn.setAttribute("aria-expanded", String(open));
  }));
  const steps = document.getElementById("process-steps");
  if (steps) steps.innerHTML = (data.steps || []).map((s,i) => `<article class="step"><span class="num">0${i+1}</span><div><h3>${s.title}</h3><p>${s.description}</p></div></article>`).join("");
  const table = document.getElementById("resource-table");
  if (table) table.innerHTML = (data.resources || []).map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("");
  const toggle = document.querySelector(".menu-toggle"), nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => { nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", nav.classList.contains("open")); });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded","false"); }));
  }
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const target = document.querySelector(a.getAttribute("href"));
    if (target) { e.preventDefault(); target.scrollIntoView({behavior:"smooth",block:"start"}); history.replaceState(null,"",a.getAttribute("href")); }
  }));
})();
