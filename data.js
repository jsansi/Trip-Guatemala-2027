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
  { t: "¿En cuál auto van Jenny y Milton?", done: false },
  { t: "¿Caravana juntos o cada quien por su lado? Punto de encuentro", done: false },
  { t: "Hospedaje: acceso al lago, piscina y 3 habitaciones (una por pareja)", done: false },
  { t: "¿Última noche en Antigua? Depende de la hora del vuelo de regreso de Ariel", done: false },
  { t: "Carta poder: no hace falta si Jaime maneja la BT-50 y Angel la CX-30 (cada quien maneja el suyo)", done: true },
  { t: "Presupuesto por pareja", done: false },
  { t: "¿Se une más gente?", done: false }
];

/* Tipos de gasto (para ver en qué se va el dinero) */
const EXPENSE_CATS = ["Hospedaje", "Gasolina", "Comida", "Lanchas", "Tours y entradas", "Fiesta", "Frontera y peajes", "Otros"];

/* Hospedaje: lo que buscamos y opciones para revisar.
   Precios = "desde" en sitios de reserva, fecha desconocida o enero 2026: confirmar para nuestras fechas. */
const LODGING = {
  status: "Aún buscando. 3 habitaciones, una por pareja, 15–18 ene (3 noches).",
  wants: [
    "Acceso directo al lago.",
    "Piscina. En enero el agua de una piscina normal está fría (noches de ~12 °C): mejor si es temperada o tiene jacuzzi. Preguntar al reservar.",
    "Tres habitaciones privadas, una por pareja.",
    "Parqueo para la BT-50 y la CX-30.",
    "Ideal en Panajachel o cerca: ahí salen las lanchas y hay restaurantes, y se llega en carro."
  ],
  options: [
    { name: "Hotel Atitlán", town: "Panajachel · orilla del lago", what: "Piscina al aire libre y jacuzzi, jardines junto al lago. Un listado dice piscina climatizada: confirmar. La piscina cierra a las 6 pm.", price: "~$255", unit: "noche (ene 2026)" },
    { name: "Hotel Jardines del Lago", town: "Panajachel · orilla del lago", what: "Playa privada, piscina al aire libre y restaurante. Calefacción de piscina: Dato no disponible.", price: null, unit: "" },
    { name: "Porta Hotel del Lago", town: "Panajachel · a 3–5 min del lago", what: "Piscina al aire libre, jacuzzi, sauna y gimnasio. No está a la orilla.", price: "desde $187", unit: "noche" },
    { name: "Posada de Don Rodrigo", town: "Panajachel · Calle Santander, junto al lago", what: "Hotel con vista al lago. Piscina: confirmar.", price: "~$165", unit: "noche" },
    { name: "Hotel Villa Santa Catarina", town: "Santa Catarina Palopó · orilla del lago", what: "Dos piscinas al aire libre frente al lago. A unos 15 min en carro de Panajachel.", price: "$71–337", unit: "noche (varía mucho)" },
    { name: "Tzam Poc Resort", town: "Santa Catarina Palopó · a 1 min del lago", what: "Piscina al aire libre.", price: null, unit: "" },
    { name: "Casa Palopó", town: "Santa Catarina Palopó · ladera", what: "Lujo, piscina temperada (según Mr & Mrs Smith). Piscina abierta 9 am–6 pm.", price: "desde $434", unit: "noche" }
  ],
  note: "Precios tomados de Expedia, Travelocity, Booking, Hotels.com y Mr & Mrs Smith. Son referencias por habitación y cambian por fecha: cotizar 3 habitaciones para el 15–18 ene."
};

/* Itinerario. Cada día: eventos con hora, texto, nota y tags.
   places = paradas en orden (se dibuja la ruta de lancha). road = tramo en carro hacia/desde el norte.
   ask = pregunta sugerida para la IA ese día.
   tag "res" = hay que reservar · "warn" = ojo · "tbd" = por confirmar */
const DAYS = [
  {
    date: "2027-01-15", dow: "Vie", title: "Frontera, aeropuerto y lago",
    places: ["san-cristobal", "aurora", "panajachel"],
    road: { label: "Desde Sololá · CA-1", dir: "in" },
    ask: "¿Dónde cenamos rico cerca de Calle Santander?",
    ev: [
      ["4:00", "Salida de Santa Tecla y Chalatenango", "Punto de encuentro sugerido: Santa Ana, para cruzar juntos.", ["tbd"]],
      ["7:00", "Frontera San Cristóbal (CA-1)", "Lleven DUI, licencia y tarjeta de circulación originales. Ver sección Frontera.", []],
      ["Por confirmar", "Recoger a Ariel en La Aurora", "Depende de su vuelo. El otro auto puede seguir directo al lago.", ["tbd"]],
      ["Antes de las 5:30 pm", "Llegar a Panajachel", "Ruta recomendada: Panamericana (CA-1) → Los Encuentros → Sololá. No manejar de noche.", ["warn"]],
      ["Noche", "Cena tranquila en Calle Santander", "Primer día largo: algo cerca del hospedaje.", []]
    ]
  },
  {
    date: "2027-01-16", dow: "Sáb", title: "Pueblos en lancha",
    places: ["panajachel", "san-juan", "santiago", "panajachel"],
    ask: "¿Dónde almorzamos en Santiago Atitlán?",
    ev: [
      ["7:30", "Desayuno y lancha temprano", "El lago se pone picado en la tarde (viento xocomil). Mejor cruzar en la mañana.", ["warn"]],
      ["8:30", "San Juan La Laguna", "Cooperativas de tejido y tintes naturales, calles con murales.", []],
      ["11:30", "Santiago Atitlán", "Pueblo grande y tradicional; visita a Maximón con guía local.", []],
      ["1:30 pm", "Almuerzo en el pueblo", "Comedor local: pepián o caldo.", []],
      ["3:30 pm", "Regreso a Panajachel en lancha", "No esperen a la última lancha.", ["warn"]],
      ["Noche", "Salir a bailar", "Panajachel (sábado animado) o San Pedro si se hospedan allá. Ver sección Fiesta.", []]
    ]
  },
  {
    date: "2027-01-17", dow: "Dom", title: "Mercado de Chichicastenango",
    places: ["panajachel", "chichi"],
    road: { label: "Chichicastenango", dir: "both" },
    ask: "¿Qué vale la pena comprar en Chichi y a qué precio?",
    ev: [
      ["Opcional 4:00", "Amanecer en la Nariz del Indio", "Solo con guía local (tour con transporte). Fuente: Q100–150 por persona.", ["res", "warn"]],
      ["8:00", "Salida a Chichicastenango", "El mercado abre solo jueves y domingo. Aprox. 1–1.5 h por carretera.", []],
      ["9:30", "Mercado e iglesia de Santo Tomás", "Lleven efectivo en billetes pequeños y cuiden celulares.", ["warn"]],
      ["2:00 pm", "Regreso al lago", "Tarde libre: kayak, descanso o compras en Calle Santander.", []],
      ["Noche", "Última cena juntos", "Si el vuelo de Ariel es temprano el lunes: dormir en Antigua (a ~1 h del aeropuerto).", ["tbd"]]
    ]
  },
  {
    date: "2027-01-18", dow: "Lun", title: "Regreso",
    places: ["panajachel", "aurora", "san-cristobal"],
    road: { label: "Hacia Sololá · CA-1", dir: "out" },
    ask: "¿A qué hora salimos del lago para llegar a tiempo al aeropuerto?",
    ev: [
      ["Temprano", "Salida del lago", "Del lago al aeropuerto: de 3 a 4 h según el tráfico en Chimaltenango (horas pico 7–9 am y 4–6 pm).", ["warn"]],
      ["Por confirmar", "Dejar a Ariel en La Aurora", "Llegar 3 h antes de un vuelo internacional.", ["tbd"]],
      ["Tarde", "Frontera y casa", "Cruzar con luz de día.", ["warn"]]
    ]
  }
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
  { id: "nariz", t: "Amanecer en la Nariz del Indio (con guía)" },
  { id: "chichi", t: "Mercado de Chichicastenango el domingo" },
  { id: "sanpedro-noche", t: "Noche de fiesta en San Pedro" },
  { id: "antigua", t: "Última noche en Antigua" },
  { id: "kayak", t: "Kayak en el lago" },
  { id: "sanmarcos", t: "Tirarse al lago en San Marcos" },
  { id: "hotel-atitlan", t: "Cena especial en Hotel Atitlán" },
  { id: "tour-guia", t: "Tour con guía San Juan + Santiago" }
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
  ["ASISTUR 1500", "https://livinginguatemala.com/guides/asistur-1500-tourist-assistance-guatemala/"],
  ["Hoteles en Panajachel con piscina (Booking)", "https://www.booking.com/pool/city/gt/panajachel-gt.html"],
  ["Hotel Villa Santa Catarina (Hotels.com)", "https://hu.hotels.com/ho360570"],
  ["Casa Palopó (Mr & Mrs Smith)", "https://www.mrandmrssmith.com/luxury-hotels/casa-palopo"]
];
