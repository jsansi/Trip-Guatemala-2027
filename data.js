/* ==========================================================
   DATOS DEL VIAJE: todo lo que se edita está aquí.
   Para cambiar algo, pídeselo a Claude Code o edita con cuidado
   (respeta comas y comillas).
   Precios: aproximados, con su fuente y fecha. Si no hay dato: null
   → la página muestra «Dato no disponible».
   ========================================================== */

const TRIP = {
  title: "Atitlán con la gente",
  start: "2027-01-15T05:00:00-06:00",
  end: "2027-01-18T23:59:00-06:00",
  tz: "America/Guatemala",
  // Tasa de respaldo si no hay internet (Banguat, mar 2026: 1 USD = Q7.66)
  fallbackRate: 7.66,
  fallbackRateNote: "Banguat, marzo 2026"
};

/* Viajeros: agrega o quita personas aquí. color = su color fijo.
   couple = pareja (las cuentas se cuadran por pareja). car = en qué auto va (null = por definir) */
const PEOPLE = [
  { id: "jaime",  name: "Jaime",  color: "#E0A100", from: "Santa Tecla",   car: "bt50", couple: "jaime-ariel" },
  { id: "ariel",  name: "Ariel",  color: "#D2557A", from: "Richmond (vuela a La Aurora)", car: "bt50", couple: "jaime-ariel" },
  { id: "angel",  name: "Angel",  color: "#2E8B57", from: "Santa Tecla",   car: "cx30", couple: "angel-nicole" },
  { id: "nicole", name: "Nicole", color: "#7AA63A", from: "Santa Tecla",   car: "cx30", couple: "angel-nicole" },
  { id: "jenny",  name: "Jenny",  color: "#2F7FC1", from: "Chalatenango",  car: null, couple: "jenny-milton" },
  { id: "milton", name: "Milton", color: "#1F4E8C", from: "Chalatenango",  car: null, couple: "jenny-milton" }
];

const CARS = [
  { id: "bt50", name: "BT-50 2008", driver: "Jaime", seats: 5, note: "Es de Jaime. Recoge y deja a Ariel en el aeropuerto. Carga del palangana tapada y con candado.", status: "confirmado" },
  { id: "cx30", name: "CX-30 2021", driver: "Angel", seats: 5, note: "Es de Angel.", status: "confirmado" }
];

/* Pendientes del grupo: done:true cuando se resuelva */
const PENDING = [
  { t: "Boleto de Ariel (Richmond → La Aurora): número de vuelo y horarios de llegada y salida", done: false },
  { t: "¿En cuál carro van Jenny y Milton?", done: false },
  { t: "¿Caravana juntos o cada quien por su lado? Punto de encuentro", done: false },
  { t: "Hospedaje: votar y reservar (máx. ~$300 por pareja)", done: false, go: "#votar", cta: "Votar" },
  { t: "Antigua (lo pidió Ariel): ¿dormir allá el domingo o pasar el lunes? Depende del vuelo de regreso", done: false, go: "#votar", cta: "Votar" },
  { t: "Carta poder: no hace falta si Jaime maneja la BT-50 y Angel la CX-30 (cada quien maneja el suyo)", done: true },
  { t: "Presupuesto por pareja", done: false },
  { t: "¿Se une más gente?", done: false }
];

/* Tipos de gasto (para ver en qué se va el dinero) */
const EXPENSE_CATS = ["Hospedaje", "Gasolina", "Comida", "Lanchas", "Tours y entradas", "Fiesta", "Frontera y peajes", "Otros"];

/* Hospedaje: lo que buscamos y opciones para revisar.
   Precios = "desde" en sitios de reserva, fecha desconocida o enero 2026: confirmar para nuestras fechas. */
const LODGING = {
  status: "Aún sin reservar. Presupuesto: unos $300 por pareja en total (≈ $900 la casa por 3 noches). Voten abajo.",
  checked: "Precios y disponibilidad vistos en Airbnb el 12 dic 2026 para 15–18 ene, 6 huéspedes. Cambian rápido: revisen antes de reservar.",
  wants: [
    "Una habitación con cama doble por pareja (nada de dormir separados).",
    "Piscina. En enero las noches bajan a ~12 °C: mejor si es temperada o hay jacuzzi. Preguntar al anfitrión.",
    "Cerca del lago y de Panajachel, que es de donde salen las lanchas.",
    "Parqueo para la BT-50 y la CX-30.",
    "Cancelación gratuita, por si cambia algo."
  ],
  options: [
    { id: "casa-pana", name: "Casa en Panajachel", town: "Panajachel · a 8 min a pie del lago",
      total: 751, perCouple: 250, avail: "si", rating: "4.77 · 711 reseñas",
      url: "https://www.airbnb.com/rooms/5942520",
      pros: ["Cada pareja tiene su cuarto con cama doble (4 recámaras).", "Piscina privada al aire libre.", "Parqueo gratis.", "Caminan al centro, restaurantes y muelle de lanchas.", "Muchas reseñas; cancelación gratis antes del 1 ene."],
      cons: ["Una reseña dice que hay poca privacidad porque entra y sale gente: preguntar quién tiene acceso.", "No está a la orilla del lago.", "No dice si la piscina es temperada."] },
    { id: "villa-sap", name: "Villa en San Antonio Palopó", town: "San Antonio Palopó · a 10 min a pie del lago",
      total: 755, perCouple: 252, avail: "si", rating: "4.63 · 147 reseñas",
      url: "https://www.airbnb.com/rooms/699244275616224980",
      pros: ["Piscina privada al aire libre.", "Vista al lago y sin vecinos alrededor.", "Parqueo gratis."],
      cons: ["Solo un cuarto tiene cama king; los otros dos tienen 4 camas individuales: dos parejas dormirían separadas.", "Más lejos de Panajachel (unos 25 min en carro)."] },
    { id: "villas-coco", name: "Villas d Coco", town: "Panajachel · a 10 min a pie del lago",
      total: 664, perCouple: 221, avail: "no", rating: "4.88 · 217 reseñas",
      url: "https://www.airbnb.com/rooms/25804246",
      pros: ["Piscina temperada y jacuzzi.", "La más barata.", "En Panajachel."],
      cons: ["Al revisarla decía «Fechas no disponibles».", "Piscina y jacuzzi compartidos con otras villas.", "4 camas en 3 cuartos: alguna pareja podría quedar en camas separadas."] }
  ],
  note: "Descartadas: La Ermita (Santa Catarina Palopó) no está disponible en esas fechas. Los hoteles con piscina revisados salen en $165 o más por habitación y noche (≈ $500+ por pareja), arriba del presupuesto. Si eligen dormir en Antigua el domingo (opción A), la casa del lago sería solo 2 noches (15–17 ene) y habría que buscar algo en Antigua para el 17. Quedan casas en Santiago Atitlán ($623–777) sin revisar; están al otro lado del lago, a más de 1 h en carro de Panajachel."
};

/* Itinerario. Cada día: eventos con hora, texto, nota y tags.
   places = paradas en orden (se dibuja la ruta de lancha). road = tramo en carro hacia/desde el norte.
   ask = pregunta sugerida para la IA ese día.
   tag "res" = hay que reservar · "warn" = ojo · "tbd" = por confirmar */
const DAYS = [
  {
    date: "2027-01-15", dow: "Vie", title: "Llegar y descansar",
    places: ["san-cristobal", "aurora", "panajachel"],
    road: { label: "Desde Sololá · CA-1", dir: "in" },
    ask: "¿Dónde cenamos rico y tranquilo cerca de Calle Santander?",
    ev: [
      ["4:00", "Salida de Santa Tecla y Chalatenango", "Punto de encuentro sugerido: Santa Ana, para cruzar juntos.", ["tbd"]],
      ["7:00", "Frontera San Cristóbal (CA-1)", "Lleven DUI, licencia y tarjeta de circulación originales. Ver Lago › Frontera.", []],
      ["Por confirmar", "Recoger a Ariel en La Aurora", "Depende de su vuelo. La CX-30 puede seguir directo al lago.", ["tbd"]],
      ["Antes de las 5:30 pm", "Llegar a Panajachel", "Ruta: Panamericana (CA-1) → Los Encuentros → Sololá. No manejar de noche.", ["warn"]],
      ["Tarde", "Descanso: piscina, ducha, siesta", "Fue un día largo de carretera. Nada más planeado.", ["rest"]],
      ["Noche", "Cena tranquila cerca de la casa", "Calle Santander está a pocos minutos a pie.", []]
    ]
  },
  {
    date: "2027-01-16", dow: "Sáb", title: "JetSki y noche de baile",
    places: ["panajachel"],
    ask: "¿Dónde salimos a bailar en Panajachel un sábado?",
    ev: [
      ["Sin alarma", "Desayuno sin prisa", "", ["rest"]],
      ["10:00", "JetSki en el lago", "En la mañana el lago está más calmado; en la tarde sopla el xocomil. Selina Atitlán (Panajachel) alquila por hora; precio: Dato no disponible, preguntar y reservar antes.", ["res", "warn"]],
      ["12:30", "Almuerzo en Panajachel", "Ver Guía › Dónde comer.", []],
      ["Tarde", "Libre: piscina, siesta o compras en Calle Santander", "Para llegar con energía a la noche.", ["rest"]],
      ["Noche", "Salir a bailar", "Panajachel: Sócrates, El Aleph o Chapiteau (Guía › Dónde bailar). Regresar juntos y en tuk-tuk o caminando en grupo.", ["warn"]]
    ]
  },
  {
    date: "2027-01-17", dow: "Dom", title: "San Juan La Laguna (y quizá Antigua)",
    places: ["panajachel", "san-juan", "panajachel"],
    ask: "¿Qué hacemos y dónde almorzamos en San Juan La Laguna?",
    ev: [
      ["9:00", "Desayuno y lancha a San Juan La Laguna", "Lo pidió Ariel. Q25 por persona en lancha pública; pregunten el precio antes de subir. Solo efectivo.", []],
      ["9:45", "Pasear San Juan", "Murales, cooperativas de tejido y chocolate.", []],
      ["12:30", "Regreso a Panajachel y almuerzo", "En la tarde el lago se pone picado: mejor volver antes del mediodía.", ["warn"]],
      ["Opción A · 2:00 pm", "Manejar a Antigua y dormir allá", "Unos 2.5–3 h por Sololá y Chimaltenango; llegar antes de que oscurezca (~6 pm). En la noche: salsa en Las Palmas (jueves y domingo, 9 pm). El lunes quedan a ~1 h del aeropuerto.", ["tbd", "warn"]],
      ["Opción B · tarde", "Quedarse en el lago: piscina y última cena", "Antigua se visita de paso el lunes (ver Lunes).", ["rest", "tbd"]]
    ]
  },
  {
    date: "2027-01-18", dow: "Lun", title: "Regreso",
    places: ["panajachel", "aurora", "san-cristobal"],
    road: { label: "Hacia Sololá · CA-1", dir: "out" },
    ask: "¿A qué hora salimos del lago para llegar a tiempo al aeropuerto?",
    ev: [
      ["Opción A", "Mañana en Antigua", "Ya durmieron allá: caminar el centro, desayunar y salir al aeropuerto (~1 h).", ["tbd"]],
      ["Opción B", "Salir del lago temprano y parar en Antigua", "Lago → Antigua 2.5–3 h, 2–3 h de paseo, Antigua → aeropuerto ~1 h. Solo sirve si el vuelo de Ariel es en la tarde o noche.", ["tbd", "warn"]],
      ["Por confirmar", "Dejar a Ariel en La Aurora", "Llegar 3 h antes de un vuelo internacional.", ["tbd"]],
      ["Tarde", "Frontera y casa", "Cruzar con luz de día. Desde Antigua o el aeropuerto a San Cristóbal: pasar por Ciudad de Guatemala, evitar la hora pico (4–6 pm).", ["warn"]]
    ]
  }
];

/* Planes opcionales si sobra energía (no están en el itinerario) */
const EXTRAS = [
  { t: "Mercado de Chichicastenango", n: "Solo jueves y domingo; 1–1.5 h por carretera cada lado. Cambiaría el domingo tranquilo." },
  { t: "Amanecer en la Nariz del Indio", n: "Salida 4 am con guía local, Q100–150 por persona." },
  { t: "Santiago Atitlán", n: "Se puede sumar a la lancha del domingo, pero alarga el día." },
  { t: "Kayak", n: "Mejor en la mañana, con el lago calmado." },
  { t: "Fiesta en San Pedro", n: "Más ambiente, pero el regreso de noche solo es en lancha privada (cara)." }
];

/* Lugares del mapa (x,y en el dibujo del lago: 400 de ancho × 340 de alto).
   side = de qué lado va el nombre (r derecha, l izquierda) */
const PLACES = {
  "panajachel":   { name: "Panajachel",        x: 292, y: 58,  side: "r", kind: "base",  desc: "Base práctica: más hoteles, restaurantes, cajeros y la salida de lanchas." },
  "santa-cruz":   { name: "Santa Cruz La Laguna", x: 200, y: 50, side: "l", kind: "visit", desc: "Pequeño, en la ladera; vistas y comida en los hoteles del muelle." },
  "san-marcos":   { name: "San Marcos La Laguna", x: 88, y: 102, side: "r", kind: "visit", desc: "Ambiente yoga y relajado; muelle para tirarse al lago." },
  "san-juan":     { name: "San Juan La Laguna", x: 74, y: 178,  side: "r", kind: "visit", desc: "Tejidos, tintes naturales, murales. Tranquilo y bonito para fotos." },
  "san-pedro":    { name: "San Pedro La Laguna", x: 96, y: 214, side: "r", kind: "visit", desc: "El pueblo con más fiesta del lago. Lleven pasaporte o DUI original." },
  "santiago":     { name: "Santiago Atitlán",   x: 236, y: 262, side: "r", kind: "visit", desc: "El pueblo más grande; tradición tz'utujil y Maximón." },
  "chichi":       { name: "Chichicastenango",   x: 0,   y: 0,   kind: "trip",  desc: "Mercado jueves y domingo. Fuera del mapa, al norte." }
};

/* Lugares fuera del lago (para la ruta) */
const ROUTE = [
  { id: "san-cristobal", name: "Frontera San Cristóbal", note: "Recomendada para juntar Santa Tecla y Chalatenango en Santa Ana. Alternativa: Las Chinamas–Valle Nuevo." },
  { id: "aurora", name: "Aeropuerto La Aurora", note: "Zona 13, Ciudad de Guatemala. Recoger y dejar a Ariel." },
  { id: "antigua", name: "Antigua Guatemala", note: "Opción para la última noche: a ~1 h del aeropuerto y con la mejor salsa." }
];

/* Frontera y auto. Fuentes: elsalvador.com y livinginguatemala.com (2026). Confirmar antes de salir. */
const BORDER = {
  docs: [
    "DUI vigente (CA-4: no hace falta pasaporte entre El Salvador y Guatemala).",
    "Licencia de conducir vigente del que maneja.",
    "Tarjeta de circulación original del vehículo.",
    "Si el carro no está a nombre de quien maneja: autorización notarial del dueño que permita sacarlo del país. Sin ella pueden retener el carro.",
    "Prechequeo migratorio en línea de la DGME (permiso digital con código QR).",
    "Llevar pasaporte de todos modos: en San Pedro La Laguna han pedido documento original."
  ],
  tips: [
    "Crucen temprano: en la mañana suele haber menos fila.",
    "Lleven efectivo en dólares y quetzales para posibles cobros en frontera (montos: Dato no disponible).",
    "Ruta al lago: Panamericana (CA-1) hacia Sololá. Eviten la ruta Godínez–Patzún y la de Cocales–San Lucas Tolimán.",
    "No manejar de noche. En enero oscurece cerca de las 6 pm.",
    "BT-50: revisar frenos, llantas y refacción antes del viaje; la bajada de Sololá a Panajachel es empinada."
  ],
  note: "No encontramos la lista oficial de Guatemala para carros con placas salvadoreñas. Confirmen con SAT Guatemala o en la frontera."
};

/* Comida. price = nivel ($, $$, $$$) según livinginguatemala.com (dic 2026). Sin precios de menú publicados. */
const FOOD = [
  { name: "Puestos del Mercado Municipal", town: "Panajachel", what: "Pepián, jocón, rellenitos", price: "$", note: "Lo más auténtico y barato." },
  { name: "La Cocina de Sara", town: "Panajachel", what: "Comida casera guatemalteca", price: "$", note: "" },
  { name: "Posada de Don Rodrigo", town: "Panajachel", what: "Pepián, kak'ik, comida típica", price: "$$", note: "Buena para probar platos típicos." },
  { name: "El Patio", town: "Panajachel", what: "Guatemalteca e internacional, menú del día", price: "$$", note: "Clásico de locales para pepián." },
  { name: "Guajimbo's", town: "Panajachel · Calle Santander", what: "Parrilla, carnes", price: "$$", note: "A veces con música en vivo." },
  { name: "Hana", town: "Panajachel · Calle Santander", what: "Japonés: sushi y ramen", price: "$$", note: "" },
  { name: "Sunset Café", town: "Panajachel · orilla del lago", what: "Cena casual con vista", price: "$$", note: "Para el atardecer." },
  { name: "Sky Café", town: "Panajachel", what: "Café en azotea con vista al volcán", price: "$$", note: "" },
  { name: "Crossroads Café", town: "Panajachel", what: "Café de especialidad, brunch", price: "$", note: "" },
  { name: "Circus Bar", town: "Panajachel", what: "Pizza, bar, música en vivo", price: "$$", note: "" },
  { name: "Hotel Atitlán (restaurante)", town: "Panajachel · extremo norte", what: "Cena elegante junto al lago", price: "$$$", note: "Si quieren una noche especial." }
];
const PRICE_LEVELS = { "$": "Económico", "$$": "Gama media", "$$$": "Alta gama" };

const DISHES = ["Pepián", "Kak'ik", "Jocón", "Rellenitos", "Chuchitos", "Tamales", "Mojarra frita del lago", "Atol de elote", "Café de Atitlán", "Pollo Campero (sí, también)"];

/* Fiesta. Fuentes: Lonely Planet, Fodor's, SalsaVida (2026). Horarios cambian: confirmar. */
const PARTY = [
  { name: "Bar Sublime", town: "San Pedro La Laguna", what: "DJ con bachata, salsa, reggaetón y house", cover: null, note: "El centro de la fiesta en San Pedro. Bares hasta ~2 am los fines de semana." },
  { name: "Calle Principal de bares", town: "San Pedro La Laguna", what: "Varios bares seguidos para ir de uno en uno", cover: null, note: "Regresar a Panajachel de noche solo en lancha privada (cara) o dormir allá." },
  { name: "Sócrates Disco / El Aleph / Chapiteau", town: "Panajachel", what: "Discotecas para bailar hasta tarde", cover: null, note: "Info de Fodor's, puede estar desactualizada." },
  { name: "Las Palmas", town: "Antigua Guatemala", what: "Salsa y bachata (jue y dom 9 pm) y música en vivo", cover: "Q30", note: "Si duermen la última noche en Antigua. Cover según SalsaVida, 2026." },
  { name: "La Sin Ventura", town: "Antigua Guatemala", what: "Club de salsa con banda los fines de semana", cover: null, note: "Cierra lunes a miércoles." }
];

/* Precios útiles (por persona). Fuentes y fechas en note. */
const PRICES = [
  { what: "Lancha pública Panajachel → San Juan / San Marcos / Santa Cruz", price: "Q25", note: "Asociación de Lancheros San Juan. A turistas a veces cobran Q25–50: pregunten el precio antes de subir." },
  { what: "Lancha Panajachel → San Pedro o Santiago", price: "Q25–50", note: "Varía; confirmar con el lanchero. Solo efectivo." },
  { what: "Lancha privada (toda la lancha)", price: "Q100–250", note: "De noche puede pasar de Q700." },
  { what: "Tour amanecer Nariz del Indio con guía", price: "Q100–150", note: "Incluye transporte, guía y bebida caliente." },
  { what: "Tour San Juan + Santiago (6 h, guía local)", price: "US$30", note: "Más entrada de Q15. Fuente: livinginguatemala.com, oct 2026." },
  { what: "Shuttle a Chichicastenango (ida y vuelta)", price: "US$30", note: "Solo días de mercado. Nosotros vamos en carro." },
  { what: "Cover Las Palmas (Antigua)", price: "Q30", note: "SalsaVida, 2026." },
  { what: "Entradas en los pueblos", price: null, note: "" }
];

/* Clima de enero (promedios históricos) */
const CLIMA = [
  { where: "Atitlán de día", temp: "~24 °C", note: "Sol fuerte por la altura. Casi nunca llueve en enero." },
  { where: "Atitlán de noche", temp: "~12 °C", note: "Las noches más frías pueden bajar a ~6 °C." },
  { where: "Chichicastenango", temp: "Más frío que el lago", note: "Está más alto: chumpa en la mañana." },
  { where: "Antigua", temp: "Fresco de noche", note: "Temperatura exacta: Dato no disponible." }
];

/* Vestuario */
const LOOKS = [
  { when: "Lancha y pueblos", what: "Tenis cómodos, lentes de sol, gorra, bloqueador y una chumpa liviana: en la lancha hace viento." },
  { when: "Noches en el lago", what: "Suéter o chumpa abrigada y pantalón largo. Hace frío de verdad." },
  { when: "Mercado de Chichi", what: "Capas (frío temprano, calor al mediodía), mochila al frente, nada de joyas." },
  { when: "Salir a bailar", what: "Casual arreglado y zapatos cómodos (calles empedradas). Chumpa para el regreso." },
  { when: "Nariz del Indio", what: "Ropa de abrigo de verdad, linterna, zapatos para tierra." }
];

/* Seguridad. Fuente: livinginguatemala.com (dic 2026) con avisos de EE. UU., Reino Unido y Canadá. */
const SAFETY = [
  "Moverse en lancha entre pueblos y llegar a todo antes de que oscurezca.",
  "No manejar de noche. Ruta Panamericana hacia Sololá.",
  "En lancha: chaleco puesto todo el trayecto, cruzar temprano antes del viento xocomil y no subir a lanchas sobrecargadas.",
  "Senderos y volcanes solo con guía local con gafete. Ha habido asaltos en algunos senderos.",
  "No dejar bebidas solas ni aceptar invitaciones a fiestas privadas de desconocidos.",
  "Evitar tuk-tuks cuando se pueda (no están regulados).",
  "Sacar dinero en cajeros dentro de bancos o negocios. Los cajeros del lago a veces se quedan sin efectivo.",
  "Llevar DUI o pasaporte original (en San Pedro pueden no aceptar fotocopia).",
  "Algunos lancheros dicen que «es la última lancha» para cobrar más: pregunten en el muelle."
];

/* Emergencias: solo números públicos. Nunca teléfonos personales aquí. */
const EMERGENCY = [
  { name: "ASISTUR (asistencia al turista, INGUAT)", num: "1500", tel: "1500", note: "Desde número guatemalteco. Antes se llamaba PROATUR." },
  { name: "ASISTUR desde celular extranjero", num: "+502 2290-2810", tel: "+50222902810", note: "" },
  { name: "ASISTUR WhatsApp", num: "+502 5188-1819", tel: null, wa: "50251881819", note: "Fuente no oficial; confirmar." },
  { name: "Policía Nacional Civil", num: "110", tel: "110", note: "" },
  { name: "Bomberos Voluntarios", num: "122", tel: "122", note: "" },
  { name: "Consulado de El Salvador en Guatemala", num: null, tel: null, note: "Teléfono: Dato no disponible. Confirmar en rree.gob.sv." }
];

/* Checklist por categoría (se guarda en cada celular) */
const CHECK = {
  "Documentos": ["DUI", "Pasaporte (por si acaso)", "Licencia de conducir", "Tarjeta de circulación", "Carta poder notariada (si aplica)", "Prechequeo migratorio DGME", "Seguro de viaje / del carro"],
  "Dinero": ["Quetzales en billetes pequeños", "Dólares de respaldo", "Tarjeta de débito y de crédito"],
  "Ropa": ["Chumpa abrigada", "Suéter", "Pantalón largo", "Tenis cómodos", "Sandalias", "Traje de baño", "Outfit para bailar", "Gorra y lentes de sol"],
  "Salud": ["Bloqueador", "Repelente", "Pastillas para mareo (lancha)", "Medicinas personales", "Alcohol en gel"],
  "Carro": ["Revisión de frenos y llantas", "Llanta de repuesto y gata", "Triángulos", "Lona y candado para el palangana", "Cargador de carro"],
  "Otros": ["Cargador y batería portátil", "Linterna (Nariz del Indio)", "Bolsa seca para el celular", "Botella de agua"]
};

/* Votaciones: ideas para que cada quien marque. id único. */
const VOTES = [
  { id: "jetski", t: "JetSki el sábado en la mañana" },
  { id: "bailar-pana", t: "Salir a bailar el sábado en Panajachel" },
  { id: "sanjuan", t: "Lancha a San Juan el domingo" },
  { id: "chichi", t: "Cambiar el domingo por el mercado de Chichicastenango" },
  { id: "nariz", t: "Amanecer en la Nariz del Indio (4 am, con guía)" },
  { id: "antigua-a", t: "Antigua opción A: dormir allá el domingo (lago solo 2 noches)" },
  { id: "antigua-b", t: "Antigua opción B: de paso el lunes, antes del aeropuerto" },
  { id: "kayak", t: "Kayak en el lago" },
  { id: "sanpedro-noche", t: "Noche de fiesta en San Pedro" }
];

/* Fuentes de la investigación */
const SOURCES = [
  ["livinginguatemala.com: restaurantes, lanchas, seguridad y transporte (2026)", "https://livinginguatemala.com/es/panajachel/restaurantes/"],
  ["livinginguatemala.com: rutas de lancha", "https://livinginguatemala.com/es/transporte/rutas-lancha-atitlan/"],
  ["livinginguatemala.com: ¿Es seguro el lago Atitlán?", "https://livinginguatemala.com/guides/is-lake-atitlan-safe/"],
  ["elsalvador.com: prechequeo migratorio terrestre", "https://www.elsalvador.com/turismo/rutas-y-aventuras/como-hacer-prechequeo-migratorio-terrestre-en-linea/1275336/2026/"],
  ["Lonely Planet: vida nocturna en el lago Atitlán", "https://www.lonelyplanet.com/guatemala/the-highlands-lago-de-atitlan/nightlife"],
  ["Fodor's: bares en Panajachel", "https://www.fodors.com/world/mexico-and-central-america/guatemala/the-highlands/places/panajachel/things-to-do/nightlife"],
  ["SalsaVida: Las Palmas Antigua", "https://salsavida.com/event/guatemala/antigua-guatemala/thursday-sunday-salsa-bachata-party-at-las-palmas-antigua/"],
  ["Selina Atitlán: alquiler de JetSki por hora", "https://selinaatitlan.rezdy.com/545274/jet-skis"],
  ["ASISTUR 1500", "https://livinginguatemala.com/guides/asistur-1500-tourist-assistance-guatemala/"],
  ["Airbnb: casas de 3+ habitaciones con piscina en el lago (15–18 ene)", "https://www.airbnb.com/s/Lago-de-Atitlan--Guatemala/homes?min_bedrooms=3"],
  ["Hoteles en Panajachel con piscina (Booking)", "https://www.booking.com/pool/city/gt/panajachel-gt.html"]
];
