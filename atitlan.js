/* Propuesta v2 «Orilla»: solo el paisaje y el selector de etapas.
   La lógica del viaje sigue en app.js y el contenido en data.js. */
(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // El cielo según la hora real en Guatemala. Para ver otro: ?cielo=amanecer|dia|atardecer|noche
  const SKIES = ["amanecer", "dia", "atardecer", "noche"];
  const forced = new URLSearchParams(location.search).get("cielo");
  function sky() {
    if (SKIES.includes(forced)) return (document.body.dataset.sky = forced);
    const [h, m] = new Date().toLocaleTimeString("en-GB", { timeZone: TRIP.tz, hour: "2-digit", minute: "2-digit", hour12: false }).split(":").map(Number);
    const t = h * 60 + m;
    document.body.dataset.sky = t >= 300 && t < 450 ? "amanecer" : t >= 450 && t < 990 ? "dia" : t >= 990 && t < 1110 ? "atardecer" : "noche";
  }
  sky(); // antes de pintar, para que no se vea la transición al abrir

  // Debajo de cada etapa: cuánto falta o en qué día van
  function stageSubs() {
    const t = Date.now(), a = new Date(TRIP.start).getTime(), b = new Date(TRIP.end).getTime();
    const sa = $('[data-sub="antes"]'), sd = $('[data-sub="durante"]');
    if (t < a) {
      const n = Math.ceil((a - t) / 864e5);
      sa.innerHTML = `<span class="dv">faltan </span><b>${n}</b> ${n === 1 ? "día" : "días"}`;
      sd.textContent = "14 al 18 ene";
    } else if (t <= b) {
      const today = new Date().toLocaleDateString("en-CA", { timeZone: TRIP.tz });
      sa.textContent = "ya pasó";
      sd.innerHTML = `hoy es el día <b>${DAYS.findIndex((d) => d.date === today) + 1}</b>`;
    } else { sa.textContent = "ya pasó"; sd.textContent = "ya regresamos"; }
  }

  // El selector se pega arriba; con sombra solo cuando ya pasó el paisaje
  function sticky() {
    const nav = $(".stage");
    new IntersectionObserver(([e]) => nav.classList.toggle("stuck", !e.isIntersecting)).observe($("#hero"));
  }

  // Tocar el lago: ondas y el reflejo se agita un momento
  function ripples() {
    const svg = $(".scene"), box = $("#ripples"), disp = $("#water-d"), ns = "http://www.w3.org/2000/svg";
    if (calm) $$("animate", svg).forEach((a) => a.remove());
    let t0 = 0, raf = 0;
    const settle = (now) => {
      const k = Math.min(1, (now - t0) / 1400);
      disp.setAttribute("scale", (6 + 22 * (1 - k) * (1 - k)).toFixed(1));
      raf = k < 1 ? requestAnimationFrame(settle) : 0;
    };
    $("#lake-hit").addEventListener("pointerdown", (e) => {
      const m = svg.getScreenCTM(); if (!m) return;
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
      [0, 240, 480].forEach((d, i) => setTimeout(() => {
        const c = document.createElementNS(ns, "ellipse");
        c.setAttribute("class", "ripple"); c.setAttribute("cx", p.x); c.setAttribute("cy", p.y);
        c.setAttribute("rx", 54 - i * 12); c.setAttribute("ry", 9 - i * 2);
        box.appendChild(c); setTimeout(() => c.remove(), 1900);
      }, calm ? 0 : d));
      if (!calm) { t0 = performance.now(); if (!raf) raf = requestAnimationFrame(settle); }
    });
  }
  /* ---------- Itinerario más ligero ----------
     Cada actividad lleva un emoji según su título; la nota y el consejo se abren con un toque.
     No cambia ningún dato: app.js dibuja el día y aquí solo se acomoda. */
  const EMOJI = [
    [/llegar a santa tecla/, "🏠"], [/atardecer/, "🌅"], [/desayun|almuerz|cena|comer/, "🍽️"],
    [/check-in|hospedaje/, "🏡"], [/^frontera|cruzar la frontera/, "🛂"], [/aeropuerto|aurora/, "✈️"],
    [/lancha|regreso a panajachel/, "🚤"], [/rostro maya|salir el sol/, "🌄"], [/nadar/, "🏊"], [/bailar/, "💃"],
    [/dormir|siesta|descanso/, "😴"], [/compras/, "🛍️"], [/pase/, "🚶"], [/salida|sale|siguen|de la frontera/, "🚙"]
  ];
  const emojiFor = (t) => (EMOJI.find(([re]) => re.test(t)) || [0, "📍"])[1];
  function enhanceDay() {
    const ol = $("#day-body .timeline");
    if (!ol || ol.dataset.enh) return;
    ol.dataset.enh = "1";
    $$("li", ol).forEach((li) => {
      const title = $(".ev-t", li), e = emojiFor(title.firstChild.textContent.trim().toLowerCase());
      li.insertAdjacentHTML("afterbegin", `<i class="ev-e" aria-hidden="true">${e}</i>`);
      if (!$(".ev-n, .ev-safe", li)) return;
      li.classList.add("has-more"); li.tabIndex = 0; li.setAttribute("role", "button"); li.setAttribute("aria-expanded", "false");
      li.insertAdjacentHTML("beforeend", '<svg class="ic ev-chev" aria-hidden="true"><use href="#i-chev"/></svg>');
      const toggle = () => { const o = li.classList.toggle("open"); li.setAttribute("aria-expanded", String(o)); };
      li.addEventListener("click", toggle);
      li.addEventListener("keydown", (ev) => (ev.key === "Enter" || ev.key === " ") && (ev.preventDefault(), toggle()));
    });
    if ($(".has-more", ol)) $("#day-body .day-title").insertAdjacentHTML("afterend", '<p class="hint day-hint">Toca una actividad para ver los detalles y consejos.</p>');
  }
  function lighterDays() {
    enhanceDay();
    new MutationObserver(enhanceDay).observe($("#day-body"), { childList: true });
  }

  // Sin votaciones: el botón de los pendientes de hospedaje dice «Ver opciones»
  function noVotes() {
    $$("#todo a").forEach((a) => { if (a.textContent.trim() === "Votar") a.textContent = "Ver opciones"; });
  }

  /* ---------- Hospedaje en dos secciones ----------
     app.js dibuja una reserva a la vez (pestañas). Aquí se dibuja cada una y se copia a su sección. */
  const stayOf = (t) => (/jueves/i.test(t) ? "jue" : "lago");
  function splitLodging() {
    ["jue", "lago"].forEach((k) => {
      const tab = $("#stay-" + k), sec = $("#s-hosp-" + k);
      if (!tab || !sec) return;
      tab.click();
      $("[data-stay-sub]", sec).textContent = $("#stay-sub").textContent;
      $("[data-stay-list]", sec).innerHTML = $("#lodge").innerHTML;
      const n = $$("[data-stay-list] > li", sec).length, sum = $("[data-stay-sum]", sec);
      sum.textContent += ` · ${n} ${n === 1 ? "opción" : "opciones"}`;
      const open = PENDING.filter((p) => p.sec === "hospedaje" && stayOf(p.t) === k && !p.done).length;
      const pill = $("[data-stay-pill]", sec);
      pill.textContent = open ? "Falta" : "Listo"; pill.className = "pill " + (open ? "pill-r" : "pill-g");
    });
    const lago = $("#s-hosp-lago");
    if (lago) {
      $("[data-stay-checked]", lago).textContent = $("#lodge-checked").textContent;
      $("[data-stay-wants]", lago).innerHTML = $("#lodge-wants").innerHTML;
      $("[data-stay-note]", lago).textContent = $("#lodge-note").textContent;
    }
    // Los pendientes y links viejos que apuntaban a «Hospedaje» abren la sección que toca
    $$('#todo a[href="#s-hospedaje"]').forEach((a) => (a.href = "#s-hosp-" + stayOf(a.closest("li").textContent)));
    if (location.hash === "#s-hospedaje") location.replace("#s-hosp-lago");
  }

  // Cada día empieza con lo de abajo del itinerario cerrado
  function collapseOnDayChange() {
    $("#day-tabs").addEventListener("click", (e) => {
      if (!e.target.closest("button")) return;
      ["#s-ojo", "#s-obras", "#g-comida", "#s-mood", "#map-w"].forEach((id) => { const d = $(id); if (d) d.open = false; });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    stageSubs(); setInterval(() => { stageSubs(); sky(); }, 60000);
    sticky(); ripples(); collapseOnDayChange(); lighterDays(); noVotes(); splitLodging();
  });
})();
