/* Lógica de la app. El contenido vive en data.js */
(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const NA = "Dato no disponible";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem("gt27:" + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem("gt27:" + k, JSON.stringify(v)); } catch {} }
  };
  const person = (id) => PEOPLE.find((p) => p.id === id);
  const icon = (name) => `<svg class="ic" aria-hidden="true"><use href="#i-${name}"/></svg>`;

  /* ---------- Navegación por pestañas ---------- */
  const VIEWS = ["inicio", "plan", "votar", "dinero", "guia"];
  const OLD = { lago: "g-pueblos", grupo: "votar" }; // links viejos que ya circulan
  // Acepta una vista (#plan) o una sección dentro de una vista (#g-maleta)
  function show(h) {
    h = OLD[h] || h;
    let view = h, target = null;
    if (!VIEWS.includes(h)) {
      const el = h && document.getElementById(h), sec = el && el.closest(".view");
      if (sec) { view = sec.id.slice(2); target = el; } else view = "inicio";
    }
    $$(".view").forEach((v) => (v.hidden = v.id !== "v-" + view));
    document.body.dataset.view = view;
    $$(".tabbar a[data-view]").forEach((a) => a.setAttribute("aria-current", a.dataset.view === view ? "page" : "false"));
    if (target) setTimeout(() => target.scrollIntoView({ block: "start" }), 80); else window.scrollTo({ top: 0 });
  }
  window.addEventListener("hashchange", () => {
    const h = location.hash.slice(1);
    if (h.startsWith("g=")) return importExpenses(h.slice(2));
    show(h);
  });

  /* ---------- Cuenta regresiva ---------- */
  function countdown() {
    const now = Date.now(), s = new Date(TRIP.start).getTime(), e = new Date(TRIP.end).getTime();
    const el = $("#cd");
    if (now < s) {
      const d = Math.floor((s - now) / 864e5), h = Math.floor(((s - now) % 864e5) / 36e5);
      el.innerHTML = `<b>${d}</b> días <b>${h}</b> h para salir`;
      $("#home-cd").innerHTML = `Faltan <b>${d}</b> ${d === 1 ? "día" : "días"}`;
    } else if (now <= e) {
      const day = Math.floor((now - s) / 864e5) + 1;
      el.innerHTML = `Día <b>${day}</b> de ${DAYS.length}`;
      $("#home-cd").innerHTML = `Hoy es el día <b>${day}</b> de ${DAYS.length}`;
    } else { el.textContent = "Viaje terminado. ¡Gracias por venir!"; $("#home-cd").textContent = el.textContent; }
  }

  /* ---------- Plan ---------- */
  const TAGS = { res: "Reservar", warn: "Ojo", tbd: "Por confirmar", rest: "Descanso" };
  function todayIndex() {
    const t = new Date().toLocaleDateString("en-CA", { timeZone: TRIP.tz });
    return DAYS.findIndex((d) => d.date === t);
  }
  // ?dia=2 abre directo el segundo día (útil para compartir un día)
  const qDay = parseInt(new URLSearchParams(location.search).get("dia"), 10);
  let curDay = qDay >= 1 && qDay <= DAYS.length ? qDay - 1 : Math.max(0, todayIndex());
  function renderPlan() {
    const tabs = $("#day-tabs");
    tabs.innerHTML = DAYS.map((d, i) => {
      const n = d.date.slice(8);
      return `<button role="tab" aria-selected="${i === curDay}" data-i="${i}"><span>${d.dow}</span><b>${+n}</b></button>`;
    }).join("");
    const d = DAYS[curDay];
    $("#day-body").innerHTML = `
      <h2 class="day-title">${esc(d.title)}</h2>
      <ol class="timeline">${d.ev.map(([t, x, n, tags]) => `
        <li><time>${esc(t)}</time><div><p class="ev-t">${esc(x)}${(tags || []).map((g) => ` <span class="tag tag-${g}">${TAGS[g]}</span>`).join("")}</p>${n ? `<p class="ev-n">${esc(n)}</p>` : ""}</div></li>`).join("")}
      </ol>`;
    $$("#day-tabs button").forEach((b) => b.addEventListener("click", () => { curDay = +b.dataset.i; renderPlan(); drawLake(); }));
    const aq = $("#ai-q"); if (aq) aq.textContent = d.ask ? "«" + d.ask + "»" : "Rutas, comida, qué hacer ahora";
  }

  /* ---------- Planes según el mood ---------- */
  let mood = store.get("mood", MOODS[0].id);
  function renderMoods() {
    if (!MOODS.some((m) => m.id === mood)) mood = MOODS[0].id;
    $("#mood-tabs").innerHTML = MOODS.map((m) => `<button type="button" role="tab" aria-selected="${m.id === mood}" data-m="${m.id}">${esc(m.name)}</button>`).join("");
    const m = MOODS.find((x) => x.id === mood);
    $("#mood-list").innerHTML = m.plans.map((p) => `<li><b>${esc(p.t)}</b><span>${esc(p.n)}</span>${p.safe ? `<span class="safe">${icon("shield")}${esc(p.safe)}</span>` : ""}</li>`).join("");
    $$("#mood-tabs button").forEach((b) => b.addEventListener("click", () => { mood = b.dataset.m; store.set("mood", mood); renderMoods(); }));
  }

  /* ---------- Inicio ---------- */
  function renderHome() {
    $("#home-n").textContent = `${PEOPLE.length} viajeros · ${CARS.length === 1 ? "un solo carro" : CARS.length + " carros"}`;
    const open = PENDING.filter((p) => !p.done);
    $("#home-todo").innerHTML = open.length ? `<h3>Falta decidir <span class="count">${open.length}</span></h3>
      <ul class="todo">${open.map((p) => `<li><span>${esc(p.t)}</span>${p.go ? `<a class="btn btn-s ${p.cta ? "btn-primary" : "btn-ghost"}" href="${p.go}">${esc(p.cta || "Ver")}</a>` : ""}</li>`).join("")}</ul>`
      : `<h3>Todo decidido</h3><p class="hint">No queda nada pendiente. Solo falta ir.</p>`;
  }

  /* ---------- Mapa del lago ---------- */
  function lakeSVG(highlight, road) {
    const pts = Object.entries(PLACES).filter(([, p]) => p.kind !== "trip");
    const route = highlight.map((id) => PLACES[id]).filter((p) => p && p.kind !== "trip");
    // Paradas numeradas en orden (sin repetir el regreso)
    const order = {};
    highlight.filter((id) => PLACES[id] && PLACES[id].kind !== "trip").forEach((id) => { if (!(id in order)) order[id] = Object.keys(order).length + 1; });
    const showNums = Object.keys(order).length > 1;
    // Tramo en carro: entra/sale por el norte hacia Panajachel
    const pana = PLACES.panajachel;
    const roadSVG = road ? `
      <path class="road" d="M352 -40 C340 0 320 28 ${pana.x + 8} ${pana.y - 7}" ${road.dir !== "out" ? 'marker-end="url(#arr)"' : ""} ${road.dir !== "in" ? 'marker-start="url(#arr-s)"' : ""}/>
      <text class="road-l" x="312" y="13" text-anchor="end">${esc(road.label)}</text>` : "";
    // Ruta en lancha: curva suave entre pueblos, por el agua
    const path = route.map((p, i) => {
      if (!i) return `M${p.x} ${p.y}`;
      const a = route[i - 1], mx = (a.x + p.x) / 2 + (200 - (a.x + p.x) / 2) * 0.35, my = (a.y + p.y) / 2 + (150 - (a.y + p.y) / 2) * 0.35;
      return `Q${mx} ${my} ${p.x} ${p.y}`;
    }).join(" ");
    const WATER = "M62 120 C56 86 74 58 112 50 C150 42 176 40 214 42 C252 44 290 44 318 54 C350 66 362 96 356 128 C350 158 324 176 300 188 C286 196 276 210 272 228 C268 250 258 276 238 284 C220 290 210 270 200 254 C190 238 172 236 156 244 C138 252 116 244 100 230 C82 214 64 198 60 176 C56 156 64 140 62 120Z";
    return `<svg viewBox="0 0 400 340" role="img" aria-label="Mapa del lago Atitlán con los pueblos${showNums ? " y la ruta del día" : ""}">
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" class="road-tip"/></marker>
        <marker id="arr-s" viewBox="0 0 10 10" refX="4" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="road-tip"/></marker>
      </defs>
      <rect x="-600" y="-200" width="1600" height="740" class="land"/>
      <path class="shore" d="${WATER}"/>
      <path class="water" d="${WATER}"/>
      <path class="volcano" d="M96 380 C130 330 150 284 162 262 C166 256 170 256 174 262 C186 284 206 330 240 380Z"/>
      <path class="volcano" d="M236 380 C262 330 282 278 296 252 C300 246 304 246 308 252 C316 266 324 280 334 286 C344 270 352 258 360 256 C366 255 370 260 376 270 C392 300 420 340 460 380Z"/>
      <text class="vlabel" x="168" y="326" text-anchor="middle">V. San Pedro</text><text class="vlabel" x="300" y="326" text-anchor="middle">V. Tolimán</text><text class="vlabel" x="372" y="300" text-anchor="middle">V. Atitlán</text>
      ${roadSVG}
      ${path ? `<path class="route" d="${path}"/>` : ""}
      ${pts.map(([id, p]) => {
        const on = id in order, cx = p.x, cy = p.y, base = p.kind === "base", r = base ? 10 : on ? 8 : 5;
        const right = p.side !== "l", n = showNums && on ? order[id] : "";
        return `<g class="pt ${on ? "on" : ""} ${p.kind}" data-id="${id}" tabindex="0" role="button" aria-label="${esc(p.name)}${n ? ", parada " + n : ""}">
          <circle cx="${cx}" cy="${cy}" r="${n ? (base ? 12 : 9) : r}"/>${n ? `<text class="num" x="${cx}" y="${cy + 3.6}" text-anchor="middle">${n}</text>` : ""}<text x="${right ? cx + 14 : cx - 14}" y="${cy + 4}" text-anchor="${right ? "start" : "end"}">${esc(p.name.replace(" La Laguna", ""))}</text></g>`;
      }).join("")}
    </svg>`;
  }
  function drawLake() {
    const d = DAYS[curDay];
    $$(".lake").forEach((el) => {
      el.innerHTML = lakeSVG(d.places, d.road);
      $$(".pt", el).forEach((g) => {
        const go = () => { if (location.hash !== "#g-pueblos") location.hash = "#g-pueblos"; else show("g-pueblos"); placeInfo(g.dataset.id); };
        g.addEventListener("click", go);
        g.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), go()));
      });
    });
  }
  function placeInfo(id) {
    // Resalta la fila del pueblo tocado en la lista (sin duplicar el texto)
    $$("#places li").forEach((li) => li.classList.toggle("sel", li.dataset.id === id));
    const li = $(`#places li[data-id="${id}"]`);
    if (li) setTimeout(() => li.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
  }
  function renderLake() {
    $("#places").innerHTML = Object.entries(PLACES).map(([id, p]) => `<li data-id="${id}"><b>${esc(p.name)}</b><span>${esc(p.desc)}</span></li>`).join("");
    $("#route").innerHTML = ROUTE.map((r) => `<li><b>${esc(r.name)}</b><span>${esc(r.note)}</span></li>`).join("");
    $("#border-docs").innerHTML = BORDER.docs.map((d) => `<li>${esc(d)}</li>`).join("");
    $("#border-tips").innerHTML = BORDER.tips.map((d) => `<li>${esc(d)}</li>`).join("");
    $("#border-note").textContent = BORDER.note;
    $("#cars").innerHTML = CARS.map((c) => {
      const riders = PEOPLE.filter((p) => p.car === c.id);
      return `<li class="car"><div class="car-h"><b>${esc(c.name)}</b><span class="tag ${c.status === "pendiente" ? "tag-tbd" : "tag-ok"}">${c.status === "pendiente" ? "Por confirmar" : "Confirmado"}</span></div>
        <p>Maneja ${c.driver ? esc(c.driver) : "por definir"} · ${c.seats ? c.seats + " asientos" : "asientos: Dato no disponible"}</p>
        <p class="riders">${riders.map((p) => `<span class="dot" style="--c:${p.color}">${esc(p.name)}</span>`).join("")}${c.seats && riders.length < c.seats ? `<span class="free">${c.seats - riders.length} libres</span>` : ""}</p>
        <p class="muted">${esc(c.note)}</p></li>`;
    }).join("") + (() => {
      const loose = PEOPLE.filter((p) => !p.car);
      return loose.length ? `<li class="car car-tbd"><div class="car-h"><b>Sin carro todavía</b><span class="tag tag-tbd">Por decidir</span></div>
        <p class="riders">${loose.map((p) => `<span class="dot" style="--c:${p.color}">${esc(p.name)}</span>`).join("")}</p>
        <p class="muted">Falta decidir en qué carro van.</p></li>` : "";
    })();
  }

  /* ---------- Conversor ---------- */
  let rate = store.get("rate", null);
  function rateLabel() {
    if (rate && rate.v) {
      const d = new Date(rate.t).toLocaleDateString("es-SV", { day: "numeric", month: "short" });
      return `1 USD = Q${rate.v.toFixed(2)} · tasa del ${d}`;
    }
    return `1 USD = Q${TRIP.fallbackRate.toFixed(2)} · tasa de respaldo (${TRIP.fallbackRateNote})`;
  }
  const R = () => (rate && rate.v) || TRIP.fallbackRate;
  async function loadRate() {
    if (rate && Date.now() - rate.t < 6 * 36e5) return;
    try {
      const r = await fetch("https://open.er-api.com/v6/latest/USD", { cache: "no-store" });
      const j = await r.json();
      if (j && j.rates && j.rates.GTQ) { rate = { v: j.rates.GTQ, t: Date.now() }; store.set("rate", rate); }
    } catch {}
    updateConv(); renderExp();
  }
  let dir = "gtq"; // moneda que se escribe
  function fmt(n, cur) {
    if (!isFinite(n)) n = 0;
    return cur === "gtq" ? "Q" + n.toLocaleString("es-SV", { maximumFractionDigits: 2, minimumFractionDigits: n % 1 ? 2 : 0 })
                         : "$" + n.toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: 2 });
  }
  function updateConv() {
    $$(".rate-label").forEach((e) => (e.textContent = rateLabel()));
    const tq = $("#tile-q100"); if (tq) tq.textContent = fmt(100 / R(), "usd");
    $$(".conv").forEach((c) => {
      const inp = $(".conv-in", c), v = parseFloat((inp.value || "0").replace(",", ".")) || 0;
      const out = dir === "gtq" ? v / R() : v * R();
      $(".conv-out", c).textContent = fmt(out, dir === "gtq" ? "usd" : "gtq");
      $(".conv-cur", c).textContent = dir === "gtq" ? "Q" : "$";
      $(".conv-swap", c).setAttribute("aria-label", dir === "gtq" ? "Cambiar a dólares → quetzales" : "Cambiar a quetzales → dólares");
      $(".conv-quick", c).innerHTML = (dir === "gtq" ? [25, 50, 100, 200, 500] : [5, 10, 20, 50, 100])
        .map((q) => `<button type="button" data-q="${q}">${fmt(q, dir)}</button>`).join("");
      $$(".conv-quick button", c).forEach((b) => b.addEventListener("click", () => { inp.value = b.dataset.q; updateConv(); }));
    });
  }
  function initConv() {
    $$(".conv").forEach((c) => {
      $(".conv-in", c).addEventListener("input", updateConv);
      $(".conv-swap", c).addEventListener("click", () => {
        const out = parseFloat($(".conv-out", c).textContent.replace(/[^0-9.]/g, "")) || "";
        dir = dir === "gtq" ? "usd" : "gtq";
        $$(".conv-in").forEach((i) => (i.value = out ? Math.round(out * 100) / 100 : ""));
        updateConv();
      });
    });
    updateConv();
    loadRate();
  }

  /* ---------- Gastos compartidos ---------- */
  /* Cada gasto: {desc, cat, amt, cur, rate, payer, split[]}.
     Cada transferencia (reembolso): {type:"transfer", from, to, usd}.
     Las cuentas se pueden ver por persona o por pareja (PEOPLE[].couple). */
  let exp = store.get("exp", []);
  let byCouple = store.get("byCouple", true);
  const saveExp = () => { store.set("exp", exp); renderExp(); };
  // Usa la tasa guardada al anotar el gasto, para que el total no cambie con la tasa del día
  function toUSD(e) { return e.type === "transfer" ? e.usd : e.cur === "usd" ? e.amt : e.amt / (e.rate || R()); }
  const isTransfer = (e) => e.type === "transfer";
  const couples = () => [...new Set(PEOPLE.map((p) => p.couple || p.id))];
  const coupleOf = (id) => (person(id) || {}).couple || id;
  const members = (cid) => PEOPLE.filter((p) => (p.couple || p.id) === cid);
  const unitName = (u) => byCouple ? members(u).map((p) => p.name).join(" y ") : (person(u) || {}).name || "?";
  const unitDots = (u) => (byCouple ? members(u) : [person(u)]).filter(Boolean).map((p) => `<span class="dot" style="--c:${p.color}">${esc(p.name)}</span>`).join(byCouple ? '<span class="amp">y</span>' : "");
  function balances() {
    const b = Object.fromEntries(PEOPLE.map((p) => [p.id, 0]));
    exp.forEach((e) => {
      if (isTransfer(e)) { if (b[e.from] != null) b[e.from] += e.usd; if (b[e.to] != null) b[e.to] -= e.usd; return; }
      const usd = toUSD(e), share = usd / e.split.length;
      if (b[e.payer] != null) b[e.payer] += usd;
      e.split.forEach((id) => { if (b[id] != null) b[id] -= share; });
    });
    if (!byCouple) return b;
    const c = {};
    Object.entries(b).forEach(([id, v]) => { const k = coupleOf(id); c[k] = (c[k] || 0) + v; });
    return c;
  }
  // Para registrar una transferencia entre parejas, se apunta a la primera persona de cada pareja
  const unitPerson = (u) => (byCouple ? members(u)[0].id : u);
  function settle(b) {
    const cred = [], debt = [];
    Object.entries(b).forEach(([id, v]) => { if (v > 0.01) cred.push([id, v]); else if (v < -0.01) debt.push([id, -v]); });
    cred.sort((a, c) => c[1] - a[1]); debt.sort((a, c) => c[1] - a[1]);
    const out = []; let i = 0, j = 0;
    while (i < debt.length && j < cred.length) {
      const m = Math.min(debt[i][1], cred[j][1]);
      out.push([debt[i][0], cred[j][0], m]);
      debt[i][1] -= m; cred[j][1] -= m;
      if (debt[i][1] < 0.01) i++; if (cred[j][1] < 0.01) j++;
    }
    return out;
  }
  function splitLabel(split) {
    if (split.length === PEOPLE.length) return "todos";
    const cs = couples().filter((c) => members(c).every((p) => split.includes(p.id)));
    if (cs.length && cs.reduce((n, c) => n + members(c).length, 0) === split.length) return cs.map((c) => members(c).map((p) => p.name).join(" y ")).join(" + ");
    return split.map((id) => person(id)?.name).join(", ");
  }
  function renderExp() {
    const spent = exp.filter((e) => !isTransfer(e));
    const total = spent.reduce((s, e) => s + toUSD(e), 0);
    $("#exp-total").textContent = fmt(total, "usd");
    $("#exp-total-q").textContent = "≈ " + fmt(total * R(), "gtq");
    $("#tile-exp").textContent = fmt(total, "usd");
    // Total por categoría
    const cats = {};
    spent.forEach((e) => { const k = e.cat || "Otros"; cats[k] = (cats[k] || 0) + toUSD(e); });
    $("#exp-cats").innerHTML = Object.entries(cats).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<li><span>${esc(k)}</span><b>${fmt(v, "usd")}</b></li>`).join("");
    $("#exp-list").innerHTML = exp.length ? exp.map((e, i) => {
      if (isTransfer(e)) {
        const f = person(e.from), t = person(e.to);
        return `<li class="tr"><span class="dot" style="--c:${f.color}">${esc(f.name)}</span>
          <div class="exp-d"><b>Transferencia a ${esc(t.name)}</b><small>Reembolso registrado</small></div>
          <span class="exp-a">${fmt(e.usd, "usd")}</span>
          <button class="icon-btn" data-del="${i}" aria-label="Borrar transferencia a ${esc(t.name)}">${icon("x")}</button></li>`;
      }
      const p = person(e.payer);
      return `<li><span class="dot" style="--c:${p ? p.color : "#999"}">${esc(p ? p.name : "?")}</span>
        <div class="exp-d"><b>${esc(e.desc)}</b><small>${e.cat ? esc(e.cat) + " · " : ""}entre ${esc(splitLabel(e.split))}</small></div>
        <span class="exp-a">${fmt(e.amt, e.cur)}</span>
        <button class="icon-btn" data-del="${i}" aria-label="Borrar gasto ${esc(e.desc)}">${icon("x")}</button></li>`;
    }).join("") : `<li class="empty">Todavía no hay gastos. Agreguen el primero abajo.</li>`;
    $$("#exp-list [data-del]").forEach((b) => b.addEventListener("click", () => { exp.splice(+b.dataset.del, 1); saveExp(); }));
    $$("#exp-mode button").forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.m === "pareja") === byCouple)));
    const s = settle(balances());
    $("#exp-settle").innerHTML = s.length ? s.map(([d, c, m], i) =>
      `<li><div class="st-t">${unitDots(d)} <span>le ${byCouple && members(d).length > 1 ? "deben" : "debe"}</span> <b>${fmt(m, "usd")}</b> <small>(${fmt(m * R(), "gtq")})</small> <span>a</span> ${unitDots(c)}</div>
        <button type="button" class="btn btn-done" data-st="${i}">Ya transfirió</button></li>`
    ).join("") : `<li class="empty">Todos están a mano.</li>`;
    $$("#exp-settle [data-st]").forEach((b) => b.addEventListener("click", () => {
      const [d, c, m] = s[+b.dataset.st];
      exp.push({ type: "transfer", from: unitPerson(d), to: unitPerson(c), usd: Math.round(m * 100) / 100, t: Date.now() });
      saveExp();
    }));
  }
  function setSplit(ids) { $$("#exp-split input").forEach((i) => (i.checked = ids.includes(i.value))); }
  function initExp() {
    $("#exp-payer").innerHTML = PEOPLE.map((p) => `<option value="${p.id}">${esc(p.name)}</option>`).join("");
    $("#exp-cat").innerHTML = EXPENSE_CATS.map((c) => `<option>${esc(c)}</option>`).join("");
    $("#exp-split").innerHTML = PEOPLE.map((p) => `<label class="chk"><input type="checkbox" value="${p.id}" checked><span class="dot" style="--c:${p.color}">${esc(p.name)}</span></label>`).join("");
    // Atajos para dividir: todos, una pareja o los de un carro
    const quick = [["Todos", PEOPLE.map((p) => p.id), "all"]]
      .concat(couples().filter((c) => members(c).length > 1).map((c) => [members(c).map((p) => p.name).join(" y "), members(c).map((p) => p.id), "couple"]))
      .concat(CARS.map((c) => { const ids = PEOPLE.filter((p) => p.car === c.id); return [`Los del ${c.name.split(" ")[0]} (${ids.map((p) => p.name).join(", ")})`, ids.map((p) => p.id), "car"]; }).filter(([, ids]) => ids.length && ids.length < PEOPLE.length));
    const btn = (q, i) => `<button type="button" data-q="${i}">${q[2] === "car" ? icon("car") : ""}${esc(q[0])}</button>`;
    const grp = (k, label) => { const items = quick.map((q, i) => [q, i]).filter(([q]) => q[2] === k); return items.length ? `<div class="quick-g${label ? "" : " quick-solo"}">${label ? `<span class="quick-l">${label}</span>` : ""}<div class="pills pills-btn">${items.map(([q, i]) => btn(q, i)).join("")}</div></div>` : ""; };
    $("#exp-quick").innerHTML = `<p class="quick-t">Atajos para marcar personas</p>` + grp("all", "") + grp("couple", "Una pareja") + grp("car", "Gasolina de un carro");
    $$("#exp-quick button").forEach((b) => b.addEventListener("click", () => setSplit(quick[+b.dataset.q][1])));
    $$("#exp-mode button").forEach((b) => b.addEventListener("click", () => { byCouple = b.dataset.m === "pareja"; store.set("byCouple", byCouple); renderExp(); }));
    $("#exp-form").addEventListener("submit", (ev) => {
      ev.preventDefault();
      const desc = $("#exp-desc").value.trim(), amt = parseFloat($("#exp-amt").value.replace(",", "."));
      const split = $$("#exp-split input:checked").map((i) => i.value);
      const err = $("#exp-err");
      if (!desc) { err.textContent = "Escriban qué se pagó."; return $("#exp-desc").focus(); }
      if (!(amt > 0)) { err.textContent = "Pongan un monto mayor que cero."; return $("#exp-amt").focus(); }
      if (!split.length) { err.textContent = "Marquen al menos una persona para dividir."; return; }
      err.textContent = "";
      exp.push({ desc, cat: $("#exp-cat").value, amt, cur: $("#exp-cur").value, rate: Math.round(R() * 10000) / 10000, payer: $("#exp-payer").value, split, t: Date.now() });
      $("#exp-desc").value = ""; $("#exp-amt").value = "";
      saveExp();
    });
    $("#exp-share").addEventListener("click", () => {
      const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(exp))));
      const url = location.origin + location.pathname + "#g=" + b64;
      const lines = settle(balances()).map(([d, c, m]) => `• ${unitName(d)} → ${unitName(c)}: ${fmt(m, "usd")} (${fmt(m * R(), "gtq")})`);
      const total = exp.filter((e) => !isTransfer(e)).reduce((s, e) => s + toUSD(e), 0);
      const text = `Gastos Atitlán · total ${fmt(total, "usd")}\nTransferencias pendientes${byCouple ? " (por pareja)" : ""}:\n${lines.join("\n") || "Todos a mano ✅"}\n\nAbrir la lista completa en tu celular:\n${url}`;
      window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener");
    });
    renderExp();
  }
  function importExpenses(b64) {
    try {
      const data = JSON.parse(decodeURIComponent(escape(atob(b64))));
      if (Array.isArray(data)) {
        const sheet = $("#import-sheet");
        $("#import-n").textContent = data.length;
        sheet.showModal();
        $("#import-yes").onclick = () => { exp = data; saveExp(); sheet.close(); history.replaceState(null, "", "#dinero"); show("dinero"); };
        $("#import-no").onclick = () => { sheet.close(); history.replaceState(null, "", "#dinero"); show("dinero"); };
      }
    } catch { show("dinero"); }
  }

  /* ---------- Guía ---------- */
  function renderShops() {
    $("#shop-distance").textContent = SHOPS.distance;
    $("#shops").innerHTML = SHOPS.stores.map((x) => `<li><b>${esc(x.name)}</b><span>${esc(x.where)}. ${esc(x.what)}</span></li>`).join("");
    $("#shop-safety").innerHTML = SHOPS.safety.map((x) => `<li>${esc(x)}</li>`).join("");
  }
  function renderGuide() {
    renderShops();
    const nd = (v) => (v == null ? `<span class="na">${NA}</span>` : esc(v));
    $("#food").innerHTML = FOOD.map((f) => `<li><div><b>${esc(f.name)}</b><small>${esc(f.town)}</small><p>${esc(f.what)}${f.note ? ". " + esc(f.note) : ""}</p></div><span class="lvl" title="${PRICE_LEVELS[f.price]}">${f.price}<small>${PRICE_LEVELS[f.price]}</small></span></li>`).join("");
    $("#dishes").innerHTML = DISHES.map((d) => `<li>${esc(d)}</li>`).join("");
    $("#party").innerHTML = PARTY.map((f) => `<li><div><b>${esc(f.name)}</b><small>${esc(f.town)}</small><p>${esc(f.what)}. ${esc(f.note)}</p></div><span class="lvl">${f.cover ? esc(f.cover) : ""}<small>${f.cover ? "cover" : "Cover: " + NA}</small></span></li>`).join("");
    $("#prices").innerHTML = PRICES.map((p) => `<tr><th scope="row">${esc(p.what)}${p.note ? `<small>${esc(p.note)}</small>` : ""}</th><td>${nd(p.price)}</td></tr>`).join("");
    $("#clima").innerHTML = CLIMA.map((c) => `<li><b>${esc(c.temp)}</b><span>${esc(c.where)}</span><small>${esc(c.note)}</small></li>`).join("");
    $("#looks").innerHTML = LOOKS.map((l) => `<li><b>${esc(l.when)}</b><span>${esc(l.what)}</span></li>`).join("");
    $("#safety").innerHTML = SAFETY.map((s) => `<li>${esc(s)}</li>`).join("");
    $("#sources").innerHTML = SOURCES.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("");
  }

  /* ---------- Grupo ---------- */
  /* Votos: un solo registro (localStorage "votes") para hospedaje y planes */
  const VOTE_L = [["si", "Sí"], ["tal", "Tal vez"], ["no", "No"]];
  const lodgeVotes = () => LODGING.options.map((o) => ({ id: "h-" + o.id, t: "Hospedaje: " + o.name }));
  function voteSeg(id, label) {
    const v = store.get("votes", {}), me = person(store.get("me", ""));
    const mark = me ? `<i class="vdot" style="--c:${me.color}" aria-hidden="true"></i>` : "";
    return `<div class="seg" role="group" aria-label="${esc(label)}">${VOTE_L.map(([k, l]) =>
      `<button type="button" data-v="${id}" data-k="${k}" aria-pressed="${v[id] === k}">${v[id] === k ? mark : ""}${l}</button>`).join("")}</div>`;
  }
  function bindVotes(root) {
    $$(root + " [data-v]").forEach((b) => b.addEventListener("click", () => {
      const v2 = store.get("votes", {}); v2[b.dataset.v] = v2[b.dataset.v] === b.dataset.k ? undefined : b.dataset.k;
      store.set("votes", v2); renderVotes(); renderLodge();
    }));
  }
  const AVAIL = { si: ["tag-ok", "Disponible"], no: ["tag-warn", "No disponible"], revisar: ["tag-tbd", "Por revisar"] };
  function renderLodge() {
    $("#lodge-status").textContent = LODGING.status;
    $("#lodge-wants").innerHTML = LODGING.wants.map((w) => `<li>${esc(w)}</li>`).join("");
    let lastStay = null;
    $("#lodge").innerHTML = LODGING.options.map((o) => {
      const [cls, lbl] = AVAIL[o.avail] || AVAIL.revisar;
      const head = o.stay !== lastStay && LODGING.stays && LODGING.stays[o.stay] ? `<li class="lodge-s"><h4>${esc(LODGING.stays[o.stay])}</h4></li>` : "";
      lastStay = o.stay;
      const nights = o.stay === "jue" ? "1 noche" : "3 noches";
      return `${head}<li class="lodge-c${o.avail === "no" ? " off" : ""}">
        <div class="lodge-h"><div><b>${esc(o.name)}</b><small>${esc(o.town)}</small></div><span class="tag ${cls}">${lbl}</span></div>
        <p class="lodge-p"><span><b>${o.total ? fmt(o.total, "usd") : NA}</b> total ${nights}</span><span><b>${o.per ? "~" + fmt(o.per, "usd") : NA}</b> por cuarto</span>${o.rating ? `<span>★ ${esc(o.rating)}</span>` : ""}</p>
        <ul class="pc" aria-label="Ventajas">${o.pros.map((x) => `<li class="pro">${icon("check")}<span>${esc(x)}</span></li>`).join("")}</ul>
        <ul class="pc" aria-label="Contras">${o.cons.map((x) => `<li class="con">${icon("x")}<span>${esc(x)}</span></li>`).join("")}</ul>
        <div class="lodge-f">${voteSeg("h-" + o.id, "Voto para " + o.name)}<a class="btn btn-ghost btn-s" href="${esc(o.url)}" target="_blank" rel="noopener">Ver en ${esc(o.site || "Airbnb")}</a></div>
      </li>`;
    }).join("");
    bindVotes("#lodge");
    $("#lodge-checked").textContent = LODGING.checked;
    $("#lodge-note").textContent = LODGING.note;
  }
  function renderGroup() {
    $("#sos").innerHTML = EMERGENCY.map((e) => {
      const link = e.tel ? `<a class="btn btn-call" href="tel:${e.tel}">${icon("phone")} ${esc(e.num)}</a>` : e.wa ? `<a class="btn btn-call" href="https://wa.me/${e.wa}" target="_blank" rel="noopener">${icon("chat")} ${esc(e.num)}</a>` : `<span class="na">${NA}</span>`;
      return `<li><div><b>${esc(e.name)}</b>${e.note ? `<small>${esc(e.note)}</small>` : ""}</div>${link}</li>`;
    }).join("");
    // Votos
    renderMe();
    renderLodge();
    renderVotes();
    renderCheck();
  }
  function renderMe() {
    const me = store.get("me", "");
    $("#me").innerHTML = PEOPLE.map((p) => `<button type="button" class="me-chip" data-id="${p.id}" aria-pressed="${p.id === me}"><span class="dot" style="--c:${p.color}">${esc(p.name)}</span></button>`).join("");
    $$("#me button").forEach((b) => b.addEventListener("click", () => { store.set("me", b.dataset.id); renderMe(); renderVotes(); renderLodge(); }));
  }
  function renderVotes() {
    $("#votes").innerHTML = VOTES.map((o) => `<li><span>${esc(o.t)}</span>${voteSeg(o.id, o.t)}</li>`).join("");
    bindVotes("#votes");
  }
  function initVoteShare() {
    $("#votes-share").addEventListener("click", () => {
      const v = store.get("votes", {}), me = person(store.get("me", ""));
      const L = { si: "✅ Sí", tal: "🤔 Tal vez", no: "❌ No" };
      const lines = lodgeVotes().concat(VOTES).filter((o) => v[o.id]).map((o) => `${L[v[o.id]]} · ${o.t}`);
      if (!lines.length) { $("#votes-err").textContent = "Marquen al menos una opción antes de enviar."; return; }
      $("#votes-err").textContent = "";
      window.open("https://wa.me/?text=" + encodeURIComponent(`Mis votos para Atitlán${me ? " (" + me.name + ")" : ""}:\n` + lines.join("\n")), "_blank", "noopener");
    });
  }
  function renderCheck() {
    const st = store.get("check", {});
    const all = Object.values(CHECK).flat().length;
    const done = Object.values(st).filter(Boolean).length;
    $("#check-bar").style.setProperty("--p", (done / all) * 100 + "%");
    $("#check-n").textContent = `${done} de ${all} listos`;
    $("#home-check").textContent = done ? `${done} de ${all} cosas listas` : `Lista de ${all} cosas para no olvidar nada`;
    $("#check").innerHTML = Object.entries(CHECK).map(([g, items]) => `<fieldset><legend>${esc(g)}</legend>${items.map((it) => {
      const k = g + "|" + it;
      return `<label class="chk"><input type="checkbox" data-k="${esc(k)}" ${st[k] ? "checked" : ""}><span>${esc(it)}</span></label>`;
    }).join("")}</fieldset>`).join("");
    $$("#check input").forEach((i) => i.addEventListener("change", () => { const s = store.get("check", {}); s[i.dataset.k] = i.checked; store.set("check", s); renderCheck(); }));
  }

  /* ---------- Preguntar a la IA (gratis: abre la app de IA con el contexto) ---------- */
  function tripContext() {
    const d = DAYS.map((x) => `${x.dow} ${x.date.slice(8)}: ${x.title} (${x.ev.map((e) => e[0] + " " + e[1]).join("; ")})`).join("\n");
    const open = PENDING.filter((p) => !p.done).map((p) => "- " + p.t).join("\n");
    return `Contexto: somos ${PEOPLE.length} amigos de El Salvador (${PEOPLE.map((p) => p.name).join(", ")}) en un viaje por carretera al Lago Atitlán, Guatemala, del 14 al 18 de enero de 2027. Somos 3 parejas (cada una quiere su propia habitación). Vamos todos en ${CARS.map((c) => c.name).join(" y ")}. Salimos el jueves 14 en la tarde y dormimos esa noche cerca del aeropuerto La Aurora (lugar por definir). Ariel aterriza en La Aurora el viernes 15 a las 5:50 am y la recogemos. Del 15 al 18 dormimos en un solo lugar en Panajachel (aún sin reservar). Ritmo tranquilo, sin correr. La seguridad es prioridad: nada de lancha ni carretera de noche, ni zonas peligrosas. Tipo de cambio aprox: 1 USD = Q${R().toFixed(2)}.\nItinerario:\n${d}\nPendientes:\n${open}\nResponde en español de El Salvador, corto y práctico, con precios aproximados en quetzales y dólares si aplica, y avisa si algo no es seguro o no lo sabes.\n\nPregunta: `;
  }
  function initAsk() {
    const sheet = $("#ask-sheet");
    $$("[data-ask]").forEach((b) => b.addEventListener("click", () => {
      // El mosaico del día ya trae su pregunta escrita
      if (b.classList.contains("tile-ai") && DAYS[curDay].ask && !$("#ask-q").value) $("#ask-q").value = DAYS[curDay].ask;
      sheet.showModal(); $("#ask-q").focus();
    }));
    $("#ask-close").addEventListener("click", () => sheet.close());
    $$("#ask-ideas button").forEach((b) => b.addEventListener("click", () => { $("#ask-q").value = b.textContent; $("#ask-q").focus(); }));
    $$("#ask-sheet [data-ai]").forEach((b) => b.addEventListener("click", async () => {
      const q = $("#ask-q").value.trim();
      if (!q) { $("#ask-err").textContent = "Escribe tu pregunta primero."; return $("#ask-q").focus(); }
      $("#ask-err").textContent = "";
      const full = tripContext() + q;
      const ai = b.dataset.ai;
      if (ai === "chatgpt") return window.open("https://chatgpt.com/?q=" + encodeURIComponent(full), "_blank", "noopener");
      if (ai === "claude") return window.open("https://claude.ai/new?q=" + encodeURIComponent(full), "_blank", "noopener");
      try { await navigator.clipboard.writeText(full); $("#ask-ok").textContent = "Pregunta copiada. Pégala en Gemini."; } catch { $("#ask-ok").textContent = "No se pudo copiar; escribe la pregunta en Gemini."; }
      window.open("https://gemini.google.com/app", "_blank", "noopener");
    }));
  }

  /* ---------- Conversor rápido (hoja) ---------- */
  function initQuick() {
    const sh = $("#conv-sheet");
    $$("[data-conv]").forEach((b) => b.addEventListener("click", () => { sh.showModal(); $(".conv-in", sh).focus(); }));
    $("#conv-close").addEventListener("click", () => sh.close());
    $$("dialog").forEach((d) => d.addEventListener("click", (e) => { if (e.target === d) d.close(); }));
  }

  /* ---------- Inicio ---------- */
  function init() {
    countdown(); setInterval(countdown, 60000);
    renderHome(); renderPlan(); renderMoods(); renderLake(); drawLake();
    const help = $("#help");
    if (!store.get("helpSeen", false)) { help.open = true; store.set("helpSeen", true); }
    initConv(); initExp(); renderGuide(); renderGroup(); initVoteShare(); initAsk(); initQuick();
    const h = location.hash.slice(1);
    if (h.startsWith("g=")) importExpenses(h.slice(2)); else show(h || (qDay ? "plan" : "inicio"));
    $("#updated").textContent = document.lastModified ? new Date(document.lastModified).toLocaleDateString("es-SV", { day: "numeric", month: "long", year: "numeric" }) : "";
    if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
  }
  document.addEventListener("DOMContentLoaded", init);
})();
