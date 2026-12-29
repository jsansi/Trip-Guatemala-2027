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
  const dots = (ps) => ps.map((p) => `<span class="dot" style="--c:${p.color}">${esc(p.name)}</span>`).join("");

  /* ---------- Etapas: Antes, Durante, Tips y Dinero ---------- */
  const VIEWS = ["antes", "durante", "tips", "dinero"];
  // Links viejos que ya circulan en WhatsApp → vista o sección nueva
  const OLD = { inicio: "antes", plan: "durante", guia: "tips", votar: "s-hospedaje", grupo: "s-hospedaje", hospedaje: "s-hospedaje",
    lago: "g-pueblos", "g-maleta": "s-maleta", "g-carretera": "s-frontera", "g-clima": "s-clima-ropa" };
  const now = () => Date.now();
  const tripStart = new Date(TRIP.start).getTime(), tripEnd = new Date(TRIP.end).getTime();
  const defaultView = () => (now() < tripStart ? "antes" : "durante");
  // Acepta una vista (#durante) o una sección dentro de una vista (#s-maleta): la abre y baja hasta ella
  function show(h) {
    h = OLD[h] || h;
    let view = h, target = null;
    if (!VIEWS.includes(h)) {
      const el = h && document.getElementById(h), sec = el && el.closest(".view");
      if (sec) { view = sec.id.slice(2); target = el; } else view = defaultView();
    }
    $$(".view").forEach((v) => (v.hidden = v.id !== "v-" + view));
    document.body.dataset.view = view;
    $$(".tabbar a[data-view]").forEach((a) => a.setAttribute("aria-current", a.dataset.view === view ? "page" : "false"));
    if (target) {
      if (target.tagName === "DETAILS") target.open = true;
      const d = target.closest("details"); if (d) d.open = true;
      setTimeout(() => target.scrollIntoView({ block: "start" }), 60);
    } else window.scrollTo({ top: 0 });
  }
  window.addEventListener("hashchange", () => {
    const h = location.hash.slice(1);
    if (h.startsWith("g=")) return importExpenses(h.slice(2));
    show(h);
  });

  /* ---------- Cuenta regresiva ---------- */
  function countdown() {
    const t = now();
    let a, d;
    if (t < tripStart) {
      const days = Math.ceil((tripStart - t) / 864e5);
      a = `Faltan <b>${days}</b> ${days === 1 ? "día" : "días"}`;
      d = `Empieza en <b>${days}</b> ${days === 1 ? "día" : "días"}`;
    } else if (t <= tripEnd) {
      const day = todayIndex() + 1;
      a = d = `Día <b>${day}</b> de ${DAYS.length}`;
    } else a = d = "Viaje terminado";
    $("#cd").innerHTML = a; $("#cd2").innerHTML = d;
  }

  /* ---------- Antes del viaje ---------- */
  // Pastilla de estado de una sección según sus pendientes (sec en data.js): rojo = falta, verde = listo
  function secPill(id, sec) {
    const items = PENDING.filter((p) => p.sec === sec), open = items.filter((p) => !p.done).length, el = $(id);
    if (!items.length) { el.textContent = ""; return; }
    el.textContent = open ? `Falta ${open}` : "Listo";
    el.className = "pill " + (open ? "pill-r" : "pill-g");
  }
  function renderTodo() {
    const open = PENDING.filter((p) => !p.done), done = PENDING.filter((p) => p.done);
    $("#todo").innerHTML = open.length ? open.map((p) => `<li><span>${esc(p.t)}</span>${p.go ? `<a class="btn btn-s btn-ghost" href="${p.go}">${esc(p.cta || "Ver")}</a>` : ""}</li>`).join("")
      : `<li class="empty">No queda nada pendiente.</li>`;
    $("#todo-done").innerHTML = done.map((p) => `<li>${icon("check")}<span>${esc(p.t)}</span></li>`).join("");
    $("#todo-done-w").hidden = !done.length;
    $("#sum-pend").textContent = open.length ? `${open.length} por resolver · ${done.length} resueltos` : "Todo resuelto";
    const pill = $("#pill-pend");
    pill.textContent = open.length || "Listo";
    pill.className = "pill " + (open.length ? "pill-r" : "pill-g");
  }
  function renderGroupInfo() {
    $("#sum-group").textContent = `${PEOPLE.length} viajeros · ${CARS.map((c) => c.name).join(", ")}`;
    secPill("#pill-group", "grupo"); secPill("#pill-border", "frontera");
    $("#cars").innerHTML = CARS.map((c) => {
      const riders = PEOPLE.filter((p) => p.car === c.id);
      return `<li class="car"><div class="car-h"><b>${esc(c.name)}</b><span class="tag ${c.status === "pendiente" ? "tag-tbd" : "tag-ok"}">${c.status === "pendiente" ? "Por confirmar" : "Confirmado"}</span></div>
        <p>Maneja ${c.driver ? esc(c.driver) : "por definir"} · ${c.seats ? c.seats + " asientos" : "asientos: " + NA}</p>
        <p class="riders">${dots(riders)}</p>
        <p class="muted">${esc(c.note)}</p></li>`;
    }).join("");
    $("#route").innerHTML = ROUTE.map((r) => `<li><b>${esc(r.name)}</b><span>${esc(r.note)}</span></li>`).join("");
    $("#border-docs").innerHTML = BORDER.docs.map((d) => `<li>${esc(d)}</li>`).join("");
    $("#border-tips").innerHTML = BORDER.tips.map((d) => `<li>${esc(d)}</li>`).join("");
    $("#border-note").textContent = BORDER.note;
  }

  /* ---------- Votos (hospedaje y planes): un solo registro "votes" ---------- */
  const VOTE_L = [["si", "Sí"], ["tal", "Tal vez"], ["no", "No"]];
  const chosen = (s) => LODGING.options.find((o) => o.stay === s && o.chosen); // elegido por el grupo
  const lodgeVotes = () => LODGING.options.filter((o) => !chosen(o.stay)).map((o) => ({ id: "h-" + o.id, t: `Hospedaje ${o.stay === "jue" ? "jueves" : "lago"}: ${o.name}` }));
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
  function renderMe() {
    const me = store.get("me", "");
    $$("[data-me]").forEach((box) => {
      box.innerHTML = PEOPLE.map((p) => `<button type="button" class="me-chip" data-id="${p.id}" aria-pressed="${p.id === me}"><span class="dot" style="--c:${p.color}">${esc(p.name)}</span></button>`).join("");
    });
    $$("[data-me] button").forEach((b) => b.addEventListener("click", () => { store.set("me", b.dataset.id); renderMe(); renderVotes(); renderLodge(); }));
  }
  const AVAIL = { si: ["tag-ok", "Disponible"], no: ["tag-warn", "No disponible"], revisar: ["tag-tbd", "Por revisar"] };
  let stay = store.get("stay", "jue");
  // El enlace abre el anuncio con nuestras fechas y número de personas ya puestos
  function lodgeUrl(o) {
    const [a, b, n] = o.stay === "jue" ? ["2027-01-14", "2027-01-15", 5] : ["2027-01-15", "2027-01-18", 6];
    if (o.booked) return o.url; // ya reservado: el anuncio con fechas saldría «no disponible»
    return o.url + (o.site === "Booking"
      ? `?checkin=${a}&checkout=${b}&group_adults=${n}&no_rooms=3&selected_currency=USD`
      : `?check_in=${a}&check_out=${b}&adults=${n}&currency=USD`);
  }
  function renderLodge() {
    const v = store.get("votes", {});
    $("#lodge-status").textContent = LODGING.status;
    $("#lodge-wants").innerHTML = LODGING.wants.map((w) => `<li>${esc(w)}</li>`).join("");
    const list = (s) => LODGING.options.filter((o) => o.stay === s && (!chosen(s) || o.chosen)); // con elegido, solo se muestra ese
    const state = (s) => { const c = chosen(s), n = list(s).length; return c ? (c.booked ? "reservado" : "falta reservar") : `${n} opciones`; };
    $("#sum-lodge").textContent = Object.keys(LODGING.stays).map((s) => `${s === "jue" ? "Jueves" : "Lago"}: ${state(s)}`).join(" · ");
    secPill("#pill-lodge", "hospedaje");
    // Dos reservas distintas: una pestaña por parada, nunca mezcladas en la misma lista
    if (!LODGING.stays[stay]) stay = "jue";
    const st = LODGING.stays[stay];
    $("#stay-tabs").innerHTML = Object.entries(LODGING.stays).map(([k, s]) =>
      `<button type="button" role="tab" id="stay-${k}" aria-controls="stay-panel" aria-selected="${k === stay}" data-s="${k}"><b>${esc(s.place)}</b><span>${esc(s.tab)}</span><small>${state(k)}</small></button>`).join("");
    $$("#stay-tabs button").forEach((b) => b.addEventListener("click", () => { stay = b.dataset.s; store.set("stay", stay); renderLodge(); $("#stay-" + stay).focus({ preventScroll: true }); }));
    $("#stay-panel").setAttribute("aria-labelledby", "stay-" + stay);
    $("#stay-title").textContent = st.title;
    $("#stay-sub").textContent = st.sub;
    $("#lodge").innerHTML = list(stay).sort((a, b) => (a.total || Infinity) - (b.total || Infinity)).map((o) => { // de menor a mayor precio
      const [cls, lbl] = o.booked ? ["tag-ok", "Reservado"] : o.chosen ? ["tag-tbd", "Falta reservar"] : AVAIL[o.avail] || AVAIL.revisar;
      const nights = o.stay === "jue" ? "1 noche" : "3 noches";
      return `<li class="lodge-c${o.avail === "no" ? " off" : ""}">
        <div class="lodge-h"><div><b>${esc(o.name)}</b><small>${esc(o.town)}</small></div><span class="tag ${cls}">${lbl}</span></div>
        <p class="lodge-p"><span><b>${o.total ? fmt(o.total, "usd") : NA}</b> ${nights}</span><span><b>${o.per ? "~" + fmt(o.per, "usd") : NA}</b> por cuarto</span>${o.rating ? `<span>★ ${esc(o.rating)}</span>` : ""}</p>
        ${o.io ? `<p class="lodge-io"><b>Entrada</b> ${esc(o.io.in)} · <b>Salida</b> hasta las ${esc(o.io.out).replace(" ", "&nbsp;")}</p>` : ""}
        ${o.air ? `<p class="lodge-air">${icon("car")}<span><b>~${o.air.min} min</b> al aeropuerto en carro (${o.air.km} km)</span></p>` : ""}
        <a class="btn btn-primary btn-s lodge-go" href="${esc(lodgeUrl(o))}" target="_blank" rel="noopener" aria-label="Ver ${esc(o.name)} en ${esc(o.site || "Airbnb")}">${o.booked ? "Ver fotos" : "Ver fotos y precio"} en ${esc(o.site || "Airbnb")}</a>
        ${o.guide ? `<ul class="pc">${o.guide.map(([h, x]) => `<li class="pro">${icon("check")}<span><b>${esc(h)}</b> ${esc(x)}</span></li>`).join("")}</ul>` : ""}
        ${o.guide ? "" : `<p class="lodge-k">${icon("check")}<span>${esc(o.pros[0] || "")}</span></p>`}
        ${!o.guide && o.cons[0] ? `<p class="lodge-k con">${icon("x")}<span>${esc(o.cons[0])}</span></p>` : ""}
        <details class="more"><summary>${o.guide ? "Camas, servicios y cancelación" : "Ver todo"}</summary>
          <ul class="pc">${o.pros.slice(o.guide ? 0 : 1).map((x) => `<li class="pro">${icon("check")}<span>${esc(x)}</span></li>`).join("")}${o.cons.slice(o.guide ? 0 : 1).map((x) => `<li class="con">${icon("x")}<span>${esc(x)}</span></li>`).join("")}</ul>
        </details>
        ${o.chosen ? "" : voteSeg("h-" + o.id, "Voto para " + o.name)}
      </li>`;
    }).join("");
    bindVotes("#lodge");
    $("#lodge-checked").textContent = LODGING.checked;
    $("#lodge-note").textContent = LODGING.note;
  }
  function renderVotes() {
    const v = store.get("votes", {});
    $("#votes").innerHTML = VOTES.map((o) => `<li><span>${esc(o.t)}</span>${voteSeg(o.id, o.t)}</li>`).join("");
    bindVotes("#votes");
    const n = VOTES.filter((o) => v[o.id]).length;
    $("#sum-votes").textContent = `${VOTES.length} ideas · llevas ${n} ${n === 1 ? "voto" : "votos"}`;
    const pill = $("#pill-votes"); pill.textContent = `${n}/${VOTES.length}`; pill.className = "pill " + (n === VOTES.length ? "pill-g" : n ? "pill-y" : "pill-r");
  }
  function initVoteShare() {
    $$("[data-share-votes]").forEach((btn) => btn.addEventListener("click", () => {
      const v = store.get("votes", {}), me = person(store.get("me", ""));
      const L = { si: "✅ Sí", tal: "🤔 Tal vez", no: "❌ No" };
      const lines = lodgeVotes().concat(VOTES).filter((o) => v[o.id]).map((o) => `${L[v[o.id]]} · ${o.t}`);
      const err = $("[data-votes-err]", btn.parentElement);
      if (!lines.length) { err.textContent = "Marquen al menos una opción antes de enviar."; return; }
      err.textContent = "";
      window.open("https://wa.me/?text=" + encodeURIComponent(`Mis votos para Atitlán${me ? " (" + me.name + ")" : ""}:\n` + lines.join("\n")), "_blank", "noopener");
    }));
  }
  function renderCheck() {
    const st = store.get("check", {});
    const all = Object.values(CHECK).flat().length;
    const done = Object.entries(st).filter(([k, x]) => x && Object.entries(CHECK).some(([g, it]) => it.some((i) => g + "|" + i === k))).length;
    $("#check-bar").style.width = (done / all) * 100 + "%";
    $("#sum-check").textContent = done ? `${done} de ${all} cosas listas` : `Lista de ${all} cosas para no olvidar nada`;
    const pill = $("#pill-check"); pill.textContent = `${done}/${all}`; pill.className = "pill " + (done === all ? "pill-g" : done ? "pill-y" : "pill-r");
    $("#check").innerHTML = Object.entries(CHECK).map(([g, items]) => `<fieldset><legend>${esc(g)}</legend>${items.map((it) => {
      const k = g + "|" + it;
      return `<label class="chk"><input type="checkbox" data-k="${esc(k)}" ${st[k] ? "checked" : ""}><span>${esc(it)}</span></label>`;
    }).join("")}</fieldset>`).join("");
    $$("#check input").forEach((i) => i.addEventListener("change", () => { const s = store.get("check", {}); s[i.dataset.k] = i.checked; store.set("check", s); renderCheck(); }));
  }

  /* ---------- Clima en tiempo real (Open-Meteo, gratis y sin clave) ---------- */
  const WMO = [[[0], "Despejado", "sun"], [[1], "Mayormente despejado", "sun"], [[2], "Parcialmente nublado", "partly"], [[3], "Nublado", "cloud"],
    [[45, 48], "Neblina", "fog"], [[51, 53, 55, 56, 57], "Llovizna", "rain"], [[61, 63, 65, 66, 67], "Lluvia", "rain"],
    [[71, 73, 75, 77, 85, 86], "Nieve", "cloud"], [[80, 81, 82], "Chubascos", "rain"], [[95, 96, 99], "Tormenta", "storm"]];
  const wmo = (c) => { const m = WMO.find(([cs]) => cs.includes(c)); return m ? { t: m[1], i: m[2] } : { t: NA, i: "cloud" }; };
  const wIcon = (n) => `<svg class="wi" aria-hidden="true"><use href="#w-${n}"/></svg>`;
  let wx = store.get("wx", null);
  const hhmm = (t) => new Date(t).toLocaleTimeString("es-SV", { hour: "numeric", minute: "2-digit" });
  const dayLabel = (iso) => { const d = new Date(iso + "T12:00:00"); return d.toLocaleDateString("es-SV", { weekday: "short", day: "numeric" }).replace(".", ""); };
  function renderWx(offline) {
    const boxes = $$("[data-wx]");
    if (!wx) {
      boxes.forEach((b) => (b.innerHTML = `<p class="wx-na">Clima en ${esc(WEATHER.name)}: ${NA}${offline ? " (sin conexión)" : "…"}</p>`));
      $("#sum-wx-a").textContent = "Pronóstico en tiempo real y promedios de enero";
      $("#pill-wx").textContent = "";
      return;
    }
    const c = wx.current, w = wmo(c.weather_code), dd = wx.daily;
    const trip = dd.time.map((t, i) => [t, i]).filter(([t]) => t >= TRIP.start.slice(0, 10) && t <= TRIP.end.slice(0, 10));
    const show = trip.length ? trip : dd.time.slice(0, 5).map((t, i) => [t, i]);
    const firstTrip = new Date(new Date(TRIP.start.slice(0, 10) + "T12:00:00").getTime() - 15 * 864e5);
    const note = trip.length ? "Pronóstico para los días del viaje." :
      `Próximos días. El pronóstico de las fechas del viaje aparece desde el ${firstTrip.toLocaleDateString("es-SV", { day: "numeric", month: "short" })} (16 días antes).`;
    const html = `<div class="wx-now">${wIcon(w.i)}<b class="wx-t">${Math.round(c.temperature_2m)}°</b>
        <span><b>${esc(w.t)}</b><small>Sensación ${Math.round(c.apparent_temperature)}° · viento ${Math.round(c.wind_speed_10m)} km/h</small></span></div>
      <p class="wx-where">${esc(WEATHER.name)}, ahora · ${offline ? "sin señal: dato de las " : "actualizado "}${hhmm(wx.t)}</p>
      <ul class="wx-days">${show.map(([t, i]) => { const d = wmo(dd.weather_code[i]); return `<li><span>${esc(dayLabel(t))}</span>${wIcon(d.i)}<b>${Math.round(dd.temperature_2m_max[i])}°</b><small>${Math.round(dd.temperature_2m_min[i])}°</small><em>${dd.precipitation_probability_max[i] ?? "–"}%</em></li>`; }).join("")}</ul>
      <p class="note">${note} Fuente: Open-Meteo. % = probabilidad de lluvia.</p>`;
    boxes.forEach((b) => (b.innerHTML = html));
    $("#sum-wx-a").textContent = `Ahora en ${WEATHER.name}: ${w.t.toLowerCase()}`;
    $("#pill-wx").textContent = `${Math.round(c.temperature_2m)}°`;
  }
  async function loadWx() {
    if (wx && now() - wx.t < 30 * 6e4) return renderWx(false);
    const u = `https://api.open-meteo.com/v1/forecast?latitude=${WEATHER.lat}&longitude=${WEATHER.lon}&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=America%2FGuatemala&forecast_days=16`;
    try {
      const j = await (await fetch(u, { cache: "no-store" })).json();
      if (!j.current || !j.daily) throw new Error("sin datos");
      wx = { current: j.current, daily: j.daily, t: now() }; store.set("wx", wx); renderWx(false);
    } catch { renderWx(true); }
  }

  /* ---------- Durante el viaje: días, mapa, guía ---------- */
  const TAGS = { res: "Reservar", warn: "Ojo", tbd: "Por confirmar", rest: "Descanso" };
  function todayIndex() {
    const t = new Date().toLocaleDateString("en-CA", { timeZone: TRIP.tz });
    return DAYS.findIndex((d) => d.date === t);
  }
  // ?dia=2 abre directo el segundo día (útil para compartir un día)
  const qDay = parseInt(new URLSearchParams(location.search).get("dia"), 10);
  let curDay = qDay >= 1 && qDay <= DAYS.length ? qDay - 1 : Math.max(0, todayIndex());
  function renderPlan() {
    const ti = todayIndex();
    $("#day-tabs").innerHTML = DAYS.map((d, i) => `<button role="tab" aria-selected="${i === curDay}" data-i="${i}"${i === ti ? ' class="today"' : ""}><span>${d.dow}</span><b>${+d.date.slice(8)}</b></button>`).join("");
    const d = DAYS[curDay];
    $("#day-body").innerHTML = `
      <h3 class="day-title">${esc(d.title)}</h3>
      <ol class="timeline">${d.ev.map(([t, x, n, tags, safe]) => `
        <li><time>${esc(t)}</time><div><p class="ev-t">${esc(x)}${(tags || []).map((g) => ` <span class="tag tag-${g}">${TAGS[g]}</span>`).join("")}</p>${n ? `<p class="ev-n">${esc(n)}</p>` : ""}${safe ? `<p class="ev-safe"><b>Seguridad</b> ${esc(safe)}</p>` : ""}</div></li>`).join("")}
      </ol>${d.alt ? `<p class="ev-safe"><b>Plan alterno</b> ${esc(d.alt)}</p>` : ""}`;
    $$("#day-tabs button").forEach((b) => b.addEventListener("click", () => { curDay = +b.dataset.i; renderPlan(); renderMoods(); drawLake(); }));
    $("#map-w").hidden = !d.places.length;
    renderDayInfo(d);
  }
  // Avisos, obras y restaurantes del día elegido. Sin datos ese día, la sección no sale
  function renderDayInfo(d) {
    const n = +d.date.slice(8), li = (xs) => (xs || []).map((x) => `<li>${esc(x)}</li>`).join("");
    $("#day-ojo").innerHTML = li(d.ojo); $("#s-ojo").hidden = !(d.ojo || []).length;
    $("#day-obras").innerHTML = li(d.obras); $("#s-obras").hidden = !(d.obras || []).length;
    const rank = (f) => ["Desayuno", "Almuerzo", "Café", "Atardecer", "Cena"].findIndex((m) => f.on[n].startsWith(m));
    const eat = FOOD.filter((f) => f.on[n]).sort((a, b) => rank(a) - rank(b));
    $("#food-title").textContent = `Dónde comer el ${dayName(d)}`;
    $("#day-eat").textContent = d.eat || "";
    $("#food").innerHTML = eat.map((f) => `<li><div><b>${esc(f.name)}</b><p class="try"><b>${esc(f.on[n])}</b></p><small>${esc(f.town)}</small><p>${esc(f.what)}${f.note ? ". " + esc(f.note) : ""}</p><p class="try"><b>Prueben:</b> ${f.try ? esc(f.try) : `<span class="na">${NA}</span>`}</p></div>${f.price ? `<span class="lvl" title="${PRICE_LEVELS[f.price]}">${f.price}<small>${PRICE_LEVELS[f.price]}</small></span>` : `<span class="lvl"><small>Precio: ${NA}</small></span>`}</li>`).join("");
    $("#food").hidden = $("#food-note").hidden = !eat.length;
  }
  const dayName = (d) => new Date(d.date + "T12:00:00").toLocaleDateString("es-SV", { weekday: "long" });
  let mood = store.get("mood", MOODS[0].id);
  // Solo muestra los ánimos y planes que caben en el día elegido arriba
  function renderMoods() {
    const d = DAYS[curDay], n = +d.date.slice(8);
    const name = dayName(d);
    const avail = MOODS.map((m) => ({ ...m, plans: m.plans.filter((p) => p.on[n]) })).filter((m) => m.plans.length);
    const m = avail.find((x) => x.id === mood) || avail[0];
    $("#s-mood").hidden = !m;
    if (!m) return;
    $("#mood-title").textContent = `¿Qué hacemos el ${name}?`;
    $("#mood-sub").textContent = avail.map((x) => x.name).join(" · ");
    $("#mood-tabs").innerHTML = avail.map((x) => `<button type="button" role="tab" aria-selected="${x === m}" data-m="${x.id}">${esc(x.name)}</button>`).join("");
    $("#mood-list").innerHTML = m.plans.map((p) => `<li><b>${esc(p.t)}</b><span class="when">${esc(p.on[n])}</span><span>${esc(p.n)}</span>${p.safe ? `<span class="safe">${icon("shield")}${esc(p.safe)}</span>` : ""}</li>`).join("");
    $$("#mood-tabs button").forEach((b) => b.addEventListener("click", () => { mood = b.dataset.m; store.set("mood", mood); renderMoods(); $(`#mood-tabs [data-m="${mood}"]`).focus(); }));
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
        const go = () => { history.pushState(null, "", "#g-pueblos"); show("g-pueblos"); placeInfo(g.dataset.id); };
        g.addEventListener("click", go);
        g.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), go()));
      });
    });
  }
  function placeInfo(id) {
    $$("#places li").forEach((li) => li.classList.toggle("sel", li.dataset.id === id));
    const li = $(`#places li[data-id="${id}"]`);
    if (li) setTimeout(() => li.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
  }
  function renderGuide() {
    const nd = (v) => (v == null ? `<span class="na">${NA}</span>` : esc(v));
    $("#places").innerHTML = Object.entries(PLACES).map(([id, p]) => `<li data-id="${id}"><b>${esc(p.name)}</b><span>${esc(p.desc)}</span></li>`).join("");
    $("#shop-distance").textContent = SHOPS.distance;
    $("#shops").innerHTML = SHOPS.stores.map((x) => `<li><b>${esc(x.name)}</b><span>${esc(x.where)}. ${esc(x.what)}</span></li>`).join("");
    $("#shop-safety").innerHTML = SHOPS.safety.map((x) => `<li>${esc(x)}</li>`).join("");
    $("#tours").innerHTML = TOURS.map((t) => `<li><b>${esc(t.name)}</b><span class="when">${nd(t.price)}</span><span>${esc(t.what)}</span><span><b>Cuándo:</b> ${esc(t.when)}</span>${t.safe ? `<span class="safe">${icon("shield")}${esc(t.safe)}</span>` : ""}</li>`).join("");
    $("#dishes").innerHTML = DISHES.map(([n, d]) => `<li><b>${esc(n)}</b><span>${esc(d)}</span></li>`).join("");
    $("#party-price").textContent = PARTY_INFO.price; $("#party-wear").textContent = PARTY_INFO.wear;
    $("#party").innerHTML = PARTY.map((f) => `<li><div><b>${esc(f.name)}</b><small>${esc(f.town)}</small><p>${esc(f.what)}. ${esc(f.note)}</p></div><span class="lvl">${f.cover ? esc(f.cover) : ""}<small>${f.cover ? "cover" : "Cover: " + NA}</small></span></li>`).join("");
    $("#prices").innerHTML = PRICES.map((p) => `<tr><th scope="row">${esc(p.what)}${p.note ? `<small>${esc(p.note)}</small>` : ""}</th><td>${nd(p.price)}</td></tr>`).join("");
    $("#clima").innerHTML = CLIMA.map((c) => `<li><b>${esc(c.temp)}</b><span>${esc(c.where)}</span><small>${esc(c.note)}</small></li>`).join("");
    $("#looks").innerHTML = LOOKS.map((l) => `<li><b>${esc(l.when)}</b><span>${esc(l.what)}</span></li>`).join("");
    $("#safety").innerHTML = SAFETY.map((s) => `<li>${esc(s)}</li>`).join("");
    $("#sources").innerHTML = SOURCES.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("");
    $("#sos").innerHTML = EMERGENCY.map((e) => {
      const link = e.tel ? `<a class="btn btn-call" href="tel:${e.tel}">${icon("phone")} ${esc(e.num)}</a>` : e.wa ? `<a class="btn btn-call" href="https://wa.me/${e.wa}" target="_blank" rel="noopener">${icon("chat")} ${esc(e.num)}</a>` : `<span class="na">${NA}</span>`;
      return `<li><div><b>${esc(e.name)}</b>${e.note ? `<small>${esc(e.note)}</small>` : ""}</div>${link}</li>`;
    }).join("");
  }

  /* ---------- Conversor ---------- */
  let rate = store.get("rate", null);
  function rateLabel() {
    if (rate && rate.v) return `1 USD = Q${rate.v.toFixed(2)} · tasa del ${new Date(rate.t).toLocaleDateString("es-SV", { day: "numeric", month: "short" })}`;
    return `1 USD = Q${TRIP.fallbackRate.toFixed(2)} · tasa de respaldo (${TRIP.fallbackRateNote})`;
  }
  const R = () => (rate && rate.v) || TRIP.fallbackRate;
  async function loadRate() {
    if (rate && now() - rate.t < 6 * 36e5) return;
    try {
      const j = await (await fetch("https://open.er-api.com/v6/latest/USD", { cache: "no-store" })).json();
      if (j && j.rates && j.rates.GTQ) { rate = { v: j.rates.GTQ, t: now() }; store.set("rate", rate); }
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
    $$(".conv").forEach((c) => {
      const inp = $(".conv-in", c), v = parseFloat((inp.value || "0").replace(",", ".")) || 0;
      const out = dir === "gtq" ? v / R() : v * R();
      $(".conv-out", c).textContent = fmt(out, dir === "gtq" ? "usd" : "gtq");
      $(".conv-cur", c).textContent = dir === "gtq" ? "Q" : "$";
      $$(".conv-dir button", c).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.d === dir)));
      $(".conv-quick", c).innerHTML = (dir === "gtq" ? [25, 50, 100, 200, 500] : [5, 10, 20, 50, 100])
        .map((q) => `<button type="button" data-q="${q}">${fmt(q, dir)}</button>`).join("");
      $$(".conv-quick button", c).forEach((b) => b.addEventListener("click", () => { inp.value = b.dataset.q; updateConv(); }));
    });
  }
  function initConv() {
    $$(".conv").forEach((c) => {
      $(".conv-in", c).addEventListener("input", updateConv);
      $$(".conv-dir button", c).forEach((b) => b.addEventListener("click", () => {
        if (b.dataset.d === dir) return;
        // Al cambiar de dirección, el resultado pasa a ser el monto escrito
        const out = parseFloat($(".conv-out", c).textContent.replace(/[^0-9.]/g, "")) || "";
        dir = b.dataset.d;
        $$(".conv-in").forEach((i) => (i.value = out ? Math.round(out * 100) / 100 : ""));
        updateConv();
      }));
    });
    const sh = $("#conv-sheet");
    $$("[data-conv]").forEach((b) => b.addEventListener("click", () => { sh.showModal(); $(".conv-in", sh).focus(); }));
    $("#conv-close").addEventListener("click", () => sh.close());
    $$("dialog").forEach((d) => d.addEventListener("click", (e) => { if (e.target === d) d.close(); }));
    updateConv();
    loadRate();
  }

  /* ---------- Pagos compartidos ----------
     Pago: {id, u, desc, cat, amt, cur, rate, payer, split[], parts?, day}. parts = monto de cada quien si no es en partes iguales. day = "antes" o la fecha de DAYS.
     Transferencia: {id, u, type:"transfer", from, to, usd, d}. d = cuánto cambia la cuenta de cada persona.
     Borrado: {id, u, del:true}: se conserva para que al juntar listas no reaparezca.
     u = última vez que se cambió. Al juntar dos listas gana la versión más nueva de cada id. */
  const norm = (e) => ({ ...e, id: e.id || "t" + (e.t || 0) + (e.type === "transfer" ? "r" : ""), u: e.u || e.t || 0 });
  let exp = store.get("exp", []).map(norm);
  let byCouple = store.get("byCouple", true);
  let payMode = store.get("payMode", "varias");
  let cardOwner = store.get("cardOwner", PEOPLE[0].id);
  let editing = null, splitMode = "igual";
  const saveExp = () => { store.set("exp", exp); renderExp(); };
  const isTransfer = (e) => e.type === "transfer";
  const live = () => exp.filter((e) => !e.del);
  const spentList = () => live().filter((e) => !isTransfer(e));
  function toUSD(e) { return isTransfer(e) ? e.usd : e.cur === "usd" ? e.amt : e.amt / (e.rate || R()); }
  const couples = () => [...new Set(PEOPLE.map((p) => p.couple || p.id))];
  const members = (cid) => PEOPLE.filter((p) => (p.couple || p.id) === cid);
  const unitIds = (u) => (byCouple ? members(u).map((p) => p.id) : [u]);
  const units = () => (byCouple ? couples() : PEOPLE.map((p) => p.id));
  const unitName = (u) => unitIds(u).map((id) => person(id).name).join(" y ");
  const unitDots = (u) => unitIds(u).map((id) => `<span class="dot" style="--c:${person(id).color}">${esc(person(id).name)}</span>`).join('<span class="amp">y</span>');
  // Por persona: puso = lo que pagó; toca = su parte; tr = transferido (+) o recibido (−); bal = puso − toca + tr
  function ledger() {
    const L = Object.fromEntries(PEOPLE.map((p) => [p.id, { puso: 0, toca: 0, tr: 0, bal: 0 }]));
    live().forEach((e) => {
      if (isTransfer(e)) { Object.entries(e.d || { [e.from]: e.usd, [e.to]: -e.usd }).forEach(([id, v]) => { if (L[id]) L[id].tr += v; }); return; }
      const usd = toUSD(e);
      if (L[e.payer]) L[e.payer].puso += usd;
      e.split.forEach((id) => { if (L[id]) L[id].toca += e.parts ? (usd * (e.parts[id] || 0)) / e.amt : usd / e.split.length; });
    });
    Object.values(L).forEach((x) => (x.bal = x.puso - x.toca + x.tr));
    return L;
  }
  function unitLedger() {
    const L = ledger();
    return units().map((u) => unitIds(u).reduce((s, id) => { ["puso", "toca", "tr", "bal"].forEach((k) => (s[k] += L[id][k])); return s; }, { u, puso: 0, toca: 0, tr: 0, bal: 0 }));
  }
  const balances = () => Object.fromEntries(unitLedger().map((x) => [x.u, x.bal]));
  function settle(b) {
    const cred = [], debt = [];
    Object.entries(b).forEach(([id, v]) => { if (v > 0.02) cred.push([id, v]); else if (v < -0.02) debt.push([id, -v]); });
    cred.sort((a, c) => c[1] - a[1]); debt.sort((a, c) => c[1] - a[1]);
    const out = []; let i = 0, j = 0;
    while (i < debt.length && j < cred.length) {
      const m = Math.min(debt[i][1], cred[j][1]);
      if (m >= 0.01) out.push([debt[i][0], cred[j][0], m]);
      debt[i][1] -= m; cred[j][1] -= m;
      if (debt[i][1] < 0.01) i++; if (cred[j][1] < 0.01) j++;
    }
    return out;
  }
  // Una transferencia entre parejas se reparte según lo que debe (o le deben) a cada quien: así cuadra también por persona
  function addTransfer(d, c, m) {
    const L = ledger(), usd = Math.round(m * 100) / 100, delta = {};
    const spread = (u, sign) => { const ids = unitIds(u), tot = ids.reduce((s, id) => s + L[id].bal, 0); ids.forEach((id) => (delta[id] = sign * usd * (Math.abs(tot) > 0.001 ? L[id].bal / tot : 1 / ids.length))); };
    spread(d, 1); spread(c, -1);
    pushTransfer(unitIds(d)[0], unitIds(c)[0], usd, delta, byCouple);
  }
  function pushTransfer(from, to, usd, delta, pair) {
    // Mismo id si dos celulares marcan la misma transferencia el mismo día: no se cuenta doble al juntar
    let id = `x-${from}-${to}-${Math.round(usd * 100)}-${new Date().toLocaleDateString("en-CA")}`;
    while (live().some((e) => e.id === id)) id += "b";
    exp = exp.filter((e) => e.id !== id).concat({ id, u: now(), type: "transfer", from, to, usd, d: delta, pair });
    saveExp();
  }
  function splitLabel(split) {
    if (split.length === PEOPLE.length) return "todos";
    const cs = couples().filter((c) => members(c).every((p) => split.includes(p.id)));
    if (cs.length && cs.reduce((n, c) => n + members(c).length, 0) === split.length) return cs.map((c) => members(c).map((p) => p.name).join(" y ")).join(" + ");
    return split.map((id) => person(id)?.name).join(", ");
  }
  const EXP_DAYS = [["antes", "Antes del viaje"]].concat(DAYS.map((d) => [d.date, `${d.dow} ${+d.date.slice(8)}`]));
  function todayKey() {
    const t = new Date().toLocaleDateString("en-CA", { timeZone: TRIP.tz });
    return EXP_DAYS.some((d) => d[0] === t) ? t : t > DAYS[DAYS.length - 1].date ? DAYS[DAYS.length - 1].date : "antes";
  }
  // "1,250.50", "1.250,50", "1,250" y "12,5" se leen bien
  function readAmt(s) {
    s = String(s).replace(/[^\d.,]/g, "");
    const c = s.lastIndexOf(","), p = s.lastIndexOf(".");
    if (c >= 0 && p >= 0) s = c > p ? s.replace(/\./g, "").replace(",", ".") : s.replace(/,/g, "");
    else if (c >= 0) s = /^\d{1,3}(,\d{3})+$/.test(s) ? s.replace(/,/g, "") : s.replace(",", ".");
    return /^\d*\.?\d*$/.test(s) ? Math.round(parseFloat(s) * 100) / 100 : NaN;
  }
  function renderPayMode() {
    $$("#pay-mode button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.pm === payMode)));
    $("#pm-una").hidden = payMode !== "una";
    $("#pm-varias-hint").hidden = payMode !== "varias";
    $("#payer-w").hidden = payMode === "una" && !editing;
    const o = person(cardOwner);
    $("#card-owner").value = cardOwner;
    $("#pm-una-hint").textContent = `Todo se paga con la tarjeta de ${o.name}. Anoten cada pago y entre quiénes se divide; abajo verán cuánto le transfiere cada ${byCouple ? "pareja" : "persona"} a ${o.name}.`;
  }
  function renderExp() {
    const spent = spentList(), total = spent.reduce((s, e) => s + toUSD(e), 0);
    $("#exp-total").textContent = fmt(total, "usd");
    $("#exp-total-q").textContent = "≈ " + fmt(total * R(), "gtq");
    $("#sum-exp").textContent = spent.length ? `${spent.length} ${spent.length === 1 ? "pago" : "pagos"} · ${fmt(total, "usd")}` : "Todavía no hay pagos";
    const cats = {};
    spent.forEach((e) => { const k = e.cat || "Otros"; cats[k] = (cats[k] || 0) + toUSD(e); });
    $("#exp-cats").innerHTML = Object.entries(cats).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<li><span>${esc(k)}</span><b>${fmt(v, "usd")}</b></li>`).join("");
    // Lista por día, en el orden del viaje
    const groups = EXP_DAYS.concat([[undefined, "Sin día"]]).map(([k, n]) => [n, spent.filter((e) => (EXP_DAYS.some((d) => d[0] === e.day) ? e.day : undefined) === k)]).filter((g) => g[1].length);
    const trs = live().filter(isTransfer);
    $("#exp-list").innerHTML = (groups.map(([n, l]) => `<li class="exp-day"><b>${esc(n)}</b><span>${fmt(l.reduce((s, e) => s + toUSD(e), 0), "usd")}</span></li>` + l.map((e) => {
      const p = person(e.payer);
      return `<li><div class="exp-d"><b>${esc(e.desc)}</b><small>Pagó ${esc(p ? p.name : "?")} · ${e.parts ? esc(e.split.map((id) => `${person(id).name} ${fmt(e.parts[id], e.cur)}`).join(", ")) : "entre " + esc(splitLabel(e.split))}${e.cat ? " · " + esc(e.cat) : ""}</small></div>
        <span class="exp-a">${fmt(e.amt, e.cur)}</span>
        <button type="button" class="btn btn-done" data-edit="${esc(e.id)}" aria-label="Editar ${esc(e.desc)}">Editar</button></li>`;
    }).join("")).join("") + (trs.length ? `<li class="exp-day"><b>Transferencias hechas</b></li>` + trs.map((e) => {
      const nm = (id) => (e.pair ? members(person(id).couple || id).map((p) => p.name).join(" y ") : person(id).name);
      return `<li class="tr"><div class="exp-d"><b>${esc(nm(e.from))} a ${esc(nm(e.to))}</b><small>Ya transferido</small></div>
        <span class="exp-a">${fmt(e.usd, "usd")}</span>
        <button type="button" class="btn btn-done" data-undo="${esc(e.id)}" aria-label="Deshacer transferencia de ${esc(nm(e.from))} a ${esc(nm(e.to))}">Deshacer</button></li>`;
    }).join("") : "")) || `<li class="empty">Todavía no hay pagos. Anoten el primero arriba.</li>`;
    $$("#exp-list [data-edit]").forEach((b) => b.addEventListener("click", () => startEdit(b.dataset.edit)));
    $$("#exp-list [data-undo]").forEach((b) => b.addEventListener("click", () => remove(b.dataset.undo)));
    $$("#exp-mode button").forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.m === "pareja") === byCouple)));
    // Cuánto puso y cuánto le toca a cada quien
    $("#exp-sum").innerHTML = spent.length ? unitLedger().map((x) => {
      const st = x.bal > 0.02 ? ["pos", `Le${byCouple && unitIds(x.u).length > 1 ? "s" : ""} deben ${fmt(x.bal, "usd")}`] : x.bal < -0.02 ? ["neg", `Debe${byCouple && unitIds(x.u).length > 1 ? "n" : ""} ${fmt(-x.bal, "usd")}`] : ["", "A mano"];
      const tr = Math.abs(x.tr) > 0.005 ? ` · ${x.tr > 0 ? "transferido" : "recibido"} ${fmt(Math.abs(x.tr), "usd")}` : "";
      return `<li><div class="sum-n">${unitDots(x.u)}</div><b class="sum-b ${st[0]}">${st[1]}</b><small>Pagado ${fmt(x.puso, "usd")} · su parte ${fmt(x.toca, "usd")}${tr}</small></li>`;
    }).join("") : "";
    const s = settle(balances());
    $("#exp-settle-h").hidden = !spent.length;
    $("#exp-settle").innerHTML = s.length ? s.map(([d, c, m], i) =>
      `<li><div class="st-t">${unitDots(d)} <span>le${byCouple && unitIds(c).length > 1 ? "s" : ""} ${byCouple && unitIds(d).length > 1 ? "transfieren" : "transfiere"}</span> <b>${fmt(m, "usd")}</b> <small>(${fmt(m * R(), "gtq")})</small> <span>a</span> ${unitDots(c)}</div>
        <button type="button" class="btn btn-done" data-st="${i}">Ya transfirió</button></li>`
    ).join("") : `<li class="empty">${spent.length ? "Todos están a mano." : "Cuando anoten pagos, aquí aparece quién le transfiere a quién."}</li>`;
    $$("#exp-settle [data-st]").forEach((b) => b.addEventListener("click", () => addTransfer(...s[+b.dataset.st])));
    renderPayMode();
  }
  function remove(id) { exp = exp.map((e) => (e.id === id ? { id, u: now(), del: true } : e)); saveExp(); }
  function setSplit(ids) { $$("#exp-split input").forEach((i) => (i.checked = ids.includes(i.value))); splitNote(); }
  // Muestra cuánto sale por persona mientras se llena el formulario
  const readParts = () => Object.fromEntries($$("#exp-parts input").map((i) => [i.dataset.id, readAmt(i.value) || 0]).filter((x) => x[1] > 0));
  const partsLeft = (a) => Math.round((a - Object.values(readParts()).reduce((s, v) => s + v, 0)) * 100) / 100;
  function setSplitMode(m) {
    splitMode = m;
    $$("#split-mode button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.sm === m)));
    $("#split-eq").hidden = m !== "igual"; $("#exp-parts").hidden = m === "igual";
    splitNote();
  }
  function splitNote() {
    $("#exp-err").textContent = "";
    if (splitMode === "montos") {
      const a = readAmt($("#exp-amt").value), c = $("#exp-cur").value, l = a > 0 ? partsLeft(a) : NaN;
      $("#exp-each").textContent = isNaN(l) ? "Escriban primero el monto total." : l === 0 ? "Repartido completo." : l > 0 ? `Faltan ${fmt(l, c)} por repartir.` : `Se pasan por ${fmt(-l, c)}.`;
      return;
    }
    const n = $$("#exp-split input:checked").length, a = readAmt($("#exp-amt").value), c = $("#exp-cur").value;
    $("#exp-each").textContent = a > 0 && n ? `Sale a ${fmt(a / n, c)} por persona (${n}).` : "";
  }
  function resetForm() {
    editing = null;
    $("#exp-desc").value = ""; $("#exp-amt").value = ""; $("#exp-err").textContent = "";
    $("#exp-h").textContent = "Anotar un pago"; $("#exp-go").textContent = "Agregar pago"; $("#exp-edit-b").hidden = true;
    $$("#exp-parts input").forEach((i) => (i.value = "")); setSplit(PEOPLE.map((p) => p.id)); setSplitMode("igual"); renderPayMode();
  }
  function startEdit(id) {
    const e = exp.find((x) => x.id === id); if (!e) return;
    editing = id;
    $("#exp-desc").value = e.desc; $("#exp-amt").value = e.amt; $("#exp-cur").value = e.cur; $("#exp-payer").value = e.payer;
    $("#exp-cat").value = e.cat || "Otros"; $("#exp-day").value = EXP_DAYS.some((d) => d[0] === e.day) ? e.day : "antes"; setSplit(e.split);
    $$("#exp-parts input").forEach((i) => (i.value = (e.parts && e.parts[i.dataset.id]) || "")); setSplitMode(e.parts ? "montos" : "igual");
    $("#exp-err").textContent = "";
    $("#exp-h").textContent = "Corregir pago"; $("#exp-go").textContent = "Guardar cambios"; $("#exp-edit-b").hidden = false;
    renderPayMode();
    $("#exp-h").scrollIntoView({ block: "start" }); $("#exp-desc").focus({ preventScroll: true });
  }
  function initExp() {
    const opts = PEOPLE.map((p) => `<option value="${p.id}">${esc(p.name)}</option>`).join("");
    $("#exp-payer").innerHTML = opts; $("#card-owner").innerHTML = opts;
    $("#exp-payer").value = store.get("lastPayer", PEOPLE[0].id);
    $("#exp-day").innerHTML = EXP_DAYS.map(([k, n]) => `<option value="${k}">${esc(n)}</option>`).join("");
    $("#exp-day").value = todayKey();
    $("#exp-cat").innerHTML = EXPENSE_CATS.map((c) => `<option>${esc(c)}</option>`).join("");
    $("#exp-split").innerHTML = PEOPLE.map((p) => `<label class="chk chk-p"><input type="checkbox" value="${p.id}" checked><span class="dot" style="--c:${p.color}">${esc(p.name)}</span></label>`).join("");
    $("#exp-parts").innerHTML = PEOPLE.map((p) => `<label><span class="dot" style="--c:${p.color}">${esc(p.name)}</span><input type="text" inputmode="decimal" autocomplete="off" placeholder="0" data-id="${p.id}" aria-label="Le toca a ${esc(p.name)}"></label>`).join("");
    $$("#split-mode button").forEach((b) => b.addEventListener("click", () => setSplitMode(b.dataset.sm)));
    $("#tr-from").innerHTML = opts; $("#tr-to").innerHTML = opts; $("#tr-to").selectedIndex = 1;
    $("#tr-form").addEventListener("submit", (ev) => {
      ev.preventDefault();
      const from = $("#tr-from").value, to = $("#tr-to").value, amt = readAmt($("#tr-amt").value), err = $("#tr-err");
      if (from === to) { err.textContent = "Escojan dos personas distintas."; return $("#tr-to").focus(); }
      if (!(amt > 0)) { err.textContent = "Pongan un monto mayor que cero."; return $("#tr-amt").focus(); }
      err.textContent = ""; $("#tr-amt").value = "";
      const usd = Math.round(($("#tr-cur").value === "usd" ? amt : amt / R()) * 100) / 100;
      pushTransfer(from, to, usd, { [from]: usd, [to]: -usd }, false);
      $("#s-lista").open = true;
    });
    // Atajos: todos, los cinco del jueves (Ariel llega el viernes) o una pareja
    const quick = [["Todos", PEOPLE.map((p) => p.id)], ["Los 5 del jueves", PEOPLE.filter((p) => p.id !== "ariel").map((p) => p.id)]].concat(couples().filter((c) => members(c).length > 1).map((c) => [members(c).map((p) => p.name).join(" y "), members(c).map((p) => p.id)]));
    $("#exp-quick").innerHTML = quick.map((q, i) => `<button type="button" data-q="${i}">${esc(q[0])}</button>`).join("");
    $$("#exp-quick button").forEach((b) => b.addEventListener("click", () => setSplit(quick[+b.dataset.q][1])));
    ["#exp-split", "#exp-parts", "#exp-amt", "#exp-cur"].forEach((s) => $(s).addEventListener("input", splitNote));
    $$("#exp-mode button").forEach((b) => b.addEventListener("click", () => { byCouple = b.dataset.m === "pareja"; store.set("byCouple", byCouple); renderExp(); }));
    $$("#pay-mode button").forEach((b) => b.addEventListener("click", () => { payMode = b.dataset.pm; store.set("payMode", payMode); renderPayMode(); }));
    $("#card-owner").addEventListener("change", (e) => { cardOwner = e.target.value; store.set("cardOwner", cardOwner); renderPayMode(); });
    $("#exp-cancel").addEventListener("click", resetForm);
    $("#exp-del").addEventListener("click", () => { const id = editing; resetForm(); remove(id); });
    $("#exp-form").addEventListener("submit", (ev) => {
      ev.preventDefault();
      const desc = $("#exp-desc").value.trim(), amt = readAmt($("#exp-amt").value);
      const parts = splitMode === "montos" ? readParts() : null;
      const split = parts ? Object.keys(parts) : $$("#exp-split input:checked").map((i) => i.value);
      const err = $("#exp-err");
      if (!desc) { err.textContent = "Escriban qué se pagó."; return $("#exp-desc").focus(); }
      if (!(amt > 0)) { err.textContent = "Pongan un monto mayor que cero."; return $("#exp-amt").focus(); }
      if (parts && partsLeft(amt) !== 0) { err.textContent = "Lo repartido tiene que sumar igual que el monto. " + $("#exp-each").textContent; return; }
      if (!split.length) { err.textContent = "Marquen al menos una persona para dividir."; return; }
      const old = editing && exp.find((e) => e.id === editing), cur = $("#exp-cur").value;
      const payer = payMode === "una" && !old ? cardOwner : $("#exp-payer").value;
      if (!old) store.set("lastPayer", payer);
      const e = { id: old ? old.id : now().toString(36) + Math.random().toString(36).slice(2, 5), u: now(), desc, cat: $("#exp-cat").value, amt, cur, rate: (old && old.rate) || Math.round(R() * 10000) / 10000, payer, split, day: $("#exp-day").value };
      if (parts) e.parts = parts;
      if (old) exp = exp.map((x) => (x.id === e.id ? e : x)); else exp.push(e);
      resetForm(); saveExp();
    });
    $("#exp-share").addEventListener("click", () => {
      const lines = settle(balances()).map(([d, c, m]) => `• ${unitName(d)} → ${unitName(c)}: ${fmt(m, "usd")} (${fmt(m * R(), "gtq")})`);
      const who = unitLedger().map((x) => `• ${unitName(x.u)}: pagado ${fmt(x.puso, "usd")}, su parte ${fmt(x.toca, "usd")}`);
      const total = spentList().reduce((s, e) => s + toUSD(e), 0);
      const text = `Pagos Atitlán · total ${fmt(total, "usd")}\n${who.join("\n")}\n\nTransferencias pendientes${byCouple ? " (por pareja)" : ""}:\n${lines.join("\n") || "Todos a mano ✅"}\n\nAbran el link para juntar estos pagos con los de su celular:\n${location.origin + location.pathname}#g=${packExp()}`;
      window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener");
    });
    renderExp(); splitNote();
  }
  /* Link compacto: "2." + base64 de filas. Los índices siguen el orden de PEOPLE, EXPENSE_CATS y EXP_DAYS */
  const PI = (id) => PEOPLE.findIndex((p) => p.id === id);
  function packExp() {
    const rows = exp.map((e) => e.del ? [e.id, e.u, 2]
      : isTransfer(e) ? [e.id, e.u, 1, PI(e.from), PI(e.to), e.usd, e.d ? PEOPLE.map((p) => Math.round((e.d[p.id] || 0) * 1e4) / 1e4) : 0, e.pair ? 1 : 0]
      : [e.id, e.u, 0, e.desc, EXPENSE_CATS.indexOf(e.cat), e.amt, e.cur === "usd" ? 1 : 0, e.rate || 0, PI(e.payer), e.split.reduce((m, id) => m | (1 << PI(id)), 0), EXP_DAYS.findIndex((d) => d[0] === e.day)].concat(e.parts ? [PEOPLE.map((p) => e.parts[p.id] || 0)] : []));
    return "2." + btoa(unescape(encodeURIComponent(JSON.stringify(rows)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function unpackExp(s) {
    if (!s.startsWith("2.")) return JSON.parse(decodeURIComponent(escape(atob(decodeURIComponent(s))))).map(norm); // links de versiones anteriores
    return JSON.parse(decodeURIComponent(escape(atob(s.slice(2).replace(/-/g, "+").replace(/_/g, "/"))))).map((r) => {
      const [id, u, k] = r, P = (i) => (PEOPLE[i] || {}).id;
      if (k === 2) return { id, u, del: true };
      if (k === 1) return { id, u, type: "transfer", from: P(r[3]), to: P(r[4]), usd: r[5], d: r[6] ? Object.fromEntries(PEOPLE.map((p, i) => [p.id, r[6][i] || 0])) : undefined, pair: !!r[7] };
      return { id, u, desc: r[3], cat: EXPENSE_CATS[r[4]] || "Otros", amt: r[5], cur: r[6] ? "usd" : "gtq", rate: r[7], payer: P(r[8]), split: PEOPLE.filter((p, i) => r[9] & (1 << i)).map((p) => p.id), ...(r[11] ? { parts: Object.fromEntries(PEOPLE.map((p, i) => [p.id, +r[11][i] || 0]).filter((x) => x[1] > 0)) } : {}), day: (EXP_DAYS[r[10]] || [])[0] };
    });
  }
  const validExp = (e) => typeof e.id === "string" && isFinite(e.u) && (e.del || (isTransfer(e) ? person(e.from) && person(e.to) && e.usd > 0 : e.amt > 0 && person(e.payer) && Array.isArray(e.split) && e.split.length && e.split.every(person) && (!e.parts || Math.abs(e.split.reduce((s, id) => s + (e.parts[id] || 0), 0) - e.amt) < 0.01)));
  function mergeExp(data) {
    const m = new Map(exp.map((e) => [e.id, e]));
    data.forEach((e) => { const o = m.get(e.id); if (!o || e.u > o.u) m.set(e.id, e); });
    return [...m.values()];
  }
  function importExpenses(b64) {
    const back = () => { history.replaceState(null, "", "#dinero"); show("dinero"); };
    try {
      const data = unpackExp(b64).filter(validExp);
      const sheet = $("#import-sheet");
      const fresh = mergeExp(data).filter((e) => !exp.includes(e)).length;
      $("#import-n").textContent = fresh ? `Trae ${fresh} ${fresh === 1 ? "cambio nuevo" : "cambios nuevos"}.` : "Ya tienen todo lo que trae este link.";
      sheet.showModal();
      $("#import-yes").onclick = () => { exp = mergeExp(data); saveExp(); sheet.close(); back(); };
      $("#import-no").onclick = () => { sheet.close(); back(); };
    } catch { back(); }
  }

  /* ---------- Arranque ---------- */
  function init() {
    countdown(); setInterval(countdown, 60000);
    renderTodo(); renderGroupInfo(); renderMe(); renderLodge(); renderVotes(); renderCheck(); initVoteShare();
    renderPlan(); renderMoods(); renderGuide(); drawLake();
    initConv(); initExp();
    renderWx(false); loadWx(); setInterval(loadWx, 30 * 6e4);
    const help = $("#help");
    if (!store.get("helpSeen2", false)) { help.open = true; store.set("helpSeen2", true); }
    const h = location.hash.slice(1);
    if (h.startsWith("g=")) importExpenses(h.slice(2)); else show(h || (qDay ? "durante" : defaultView()));
    $("#updated").textContent = document.lastModified ? new Date(document.lastModified).toLocaleDateString("es-SV", { day: "numeric", month: "long", year: "numeric" }) : "";
    if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
  }
  document.addEventListener("DOMContentLoaded", init);
})();
