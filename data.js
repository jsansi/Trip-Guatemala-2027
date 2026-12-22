/* ==========================================================
   DATOS DEL VIAJE: todo lo que se edita está aquí.
   Para cambiar algo, pídeselo a Claude Code o edita con cuidado
   (respeta comas y comillas).
   Precios: aproximados, con su fuente y fecha. Si no hay dato: null
   → la página muestra «Dato no disponible».
   ========================================================== */

const TRIP = {
  title: "Atitlán con la gente",
  // Salida: jueves 14 de Santa Tecla, entre 2 y 3 pm
  start: "2027-01-14T14:00:00-06:00",
  end: "2027-01-18T23:59:00-06:00",
  tz: "America/Guatemala",
  // Tasa de respaldo si no hay internet (Banguat, mar 2026: 1 USD = Q7.66)
  fallbackRate: 7.66,
  fallbackRateNote: "Banguat, marzo 2026"
};

/* Viajeros: agrega o quita personas aquí. color = su color fijo.
   couple = pareja (las cuentas se cuadran por pareja). car = en qué auto va (null = por definir) */
const PEOPLE = [
  { id: "jaime",  name: "Jaime",  color: "#E0A100", from: "Santa Tecla",   car: "walter", couple: "jaime-ariel" },
  { id: "ariel",  name: "Ariel",  color: "#D2557A", from: "Richmond (aterriza en La Aurora el vie 15, 5:50 am)", car: "walter", couple: "jaime-ariel" },
  { id: "angel",  name: "Angel",  color: "#2E8B57", from: "Santa Tecla",   car: "walter", couple: "angel-nicole" },
  { id: "nicole", name: "Nicole", color: "#7AA63A", from: "Santa Tecla",   car: "walter", couple: "angel-nicole" },
  { id: "jenny",  name: "Jenny",  color: "#2F7FC1", from: "Chalatenango",  car: "walter", couple: "jenny-milton" },
  { id: "milton", name: "Milton", color: "#1F4E8C", from: "Chalatenango",  car: "walter", couple: "jenny-milton" }
];

/* Un solo carro para todos. seats/driver = null → «Dato no disponible» / «por definir» */
const CARS = [
  { id: "walter", name: "Camioneta de Walter", driver: "Angel y Jaime (se turnan)", seats: null, note: "Prestada por Walter, hermano de Ariel. Van todos juntos. Sería de 3 filas (por confirmar). Modelo y número de asientos: Dato no disponible.", status: "confirmado" }
];

/* Pendientes del grupo: done:true cuando se resuelva */
const PENDING = [
  { t: "Ariel aterriza en La Aurora el viernes 15 a las 5:50 am", done: true },
  { t: "Vuelo de Ariel: número de vuelo de llegada y hora del vuelo de regreso (lunes 18)", done: false },
  { t: "Todos en la camioneta de Walter: ¿modelo, cuántos asientos y caben las maletas de 6?", done: false },
  { t: "Manejan Angel y Jaime, turnándose. Los dos llevan licencia vigente", done: true },
  { t: "Carta poder notariada de Walter para sacar la camioneta del país, que mencione a Angel y a Jaime. Sin ella pueden retenerla en la frontera", done: false },
  { t: "Jueves 14: salida de Santa Tecla entre 2 y 3 pm; Jenny y Milton llegan antes desde Chalatenango", done: true },
  { t: "¿Dónde dormimos el jueves 14? Cerca de La Aurora, para recoger a Ariel a las 5:50 am", done: false },
  { t: "Hospedaje: votar y reservar (máx. ~$300 por pareja)", done: false, go: "#votar", cta: "Votar" },
  { t: "Antigua (lo pidió Ariel) es opcional: ¿el viernes después de recogerla, el lunes o no ir?", done: false, go: "#votar", cta: "Votar" },
  { t: "Presupuesto por pareja", done: false },
  { t: "Grupo final: Jaime, Ariel, Angel, Nicole, Jenny y Milton", done: true }
];

/* Tipos de gasto (para ver en qué se va el dinero) */
const EXPENSE_CATS = ["Hospedaje", "Gasolina", "Comida", "Lanchas", "Tours y entradas", "Fiesta", "Frontera y peajes", "Otros"];

/* Hospedaje: lo que buscamos y opciones para revisar.
   Precios = "desde" en sitios de reserva, fecha desconocida o enero 2026: confirmar para nuestras fechas. */
const LODGING = {
  status: "Aún sin reservar. Presupuesto: unos $300 por pareja en total (≈ $900 la casa por 3 noches). Voten abajo.",
  checked: "Precios y disponibilidad vistos en Airbnb el 12 dic 2026 para 15–18 ene, 6 huéspedes. Cambian rápido: revisen antes de reservar.",
  wants: [
    "Un solo lugar para las 3 noches (15–18 ene).",
    "Seguro: casa con portón o vigilancia, parqueo cerrado y cerca del centro de Panajachel, para no andar de noche por calles solas.",
    "Una habitación con cama doble por pareja (nada de dormir separados).",
    "Piscina. En enero las noches bajan a ~12 °C: mejor si es temperada o hay jacuzzi. Preguntar al anfitrión.",
    "Cerca del lago y de Panajachel, que es de donde salen las lanchas.",
    "Parqueo para la camioneta.",
    "Cancelación gratuita, por si cambia algo."
  ],
  options: [
    { id: "casa-pana", name: "Casa en Panajachel", town: "Panajachel · a 8 min a pie del lago",
      total: 751, perCouple: 250, avail: "si", rating: "4.77 · 711 reseñas",
      url: "https://www.airbnb.com/rooms/5942520",
      pros: ["Cada pareja tiene su cuarto con cama doble (4 recámaras).", "Piscina privada al aire libre.", "Parqueo gratis.", "Caminan al centro, restaurantes y muelle de lanchas.", "Muchas reseñas; cancelación gratis antes del 1 ene."],
      cons: ["Una reseña dice que hay poca privacidad porque entra y sale gente: preguntar quién tiene acceso y si se puede cerrar con llave.", "No está a la orilla del lago.", "No dice si la piscina es temperada."] },
    { id: "villa-sap", name: "Villa en San Antonio Palopó", town: "San Antonio Palopó · a 10 min a pie del lago",
      total: 755, perCouple: 252, avail: "si", rating: "4.63 · 147 reseñas",
      url: "https://www.airbnb.com/rooms/699244275616224980",
      pros: ["Piscina privada al aire libre.", "Vista al lago y tranquila.", "Parqueo gratis."],
      cons: ["Solo un cuarto tiene cama king; los otros dos tienen 4 camas individuales: dos parejas dormirían separadas.", "Sin vecinos alrededor: más aislada si pasa algo.", "Más lejos de Panajachel (unos 25 min en carro): para salir de noche habría que manejar."] },
    { id: "villas-coco", name: "Villas d Coco", town: "Panajachel · a 10 min a pie del lago",
      total: 664, perCouple: 221, avail: "no", rating: "4.88 · 217 reseñas",
      url: "https://www.airbnb.com/rooms/25804246",
      pros: ["Piscina temperada y jacuzzi.", "La más barata.", "En Panajachel."],
      cons: ["Al revisarla decía «Fechas no disponibles».", "Piscina y jacuzzi compartidos con otras villas.", "4 camas en 3 cuartos: alguna pareja podría quedar en camas separadas."] }
  ],
  note: "Descartadas: La Ermita (Santa Catarina Palopó) no está disponible en esas fechas. Los hoteles con piscina revisados salen en $165 o más por habitación y noche (≈ $500+ por pareja), arriba del presupuesto. Quedan casas en Santiago Atitlán ($623–777) sin revisar; están al otro lado del lago, a más de 1 h en carro de Panajachel."
};

/* Itinerario. Cada día: eventos con hora, texto, nota y tags.
   places = paradas en orden (se dibuja la ruta de lancha). road = tramo en carro hacia/desde el norte.
   ask = pregunta sugerida para la IA ese día.
   tag "res" = hay que reservar · "warn" = ojo · "tbd" = por confirmar */
const DAYS = [
  {
    date: "2027-01-14", dow: "Jue", title: "Salida a Guatemala",
    places: [],
    ask: "¿Dónde dormimos seguros cerca del aeropuerto La Aurora?",
    ev: [
      ["Antes de las 2:00 pm", "Jenny y Milton llegan a Santa Tecla", "Vienen desde Chalatenango.", []],
      ["2:00–3:00 pm", "Salida de Santa Tecla en la camioneta de Walter", "Van Jaime, Angel, Nicole, Jenny y Milton. Manejan Angel y Jaime, turnándose.", []],
      ["Tarde", "Frontera San Cristóbal (CA-1)", "Lleven DUI, licencias de Angel y Jaime, tarjeta de circulación original y la carta poder notariada de Walter. Ver Guía › Carretera.", ["warn"]],
      ["Noche", "Dormir cerca del aeropuerto La Aurora", "Lugar por definir. En enero oscurece cerca de las 6 pm: el tramo de la frontera a la ciudad será de noche. Vayan por la carretera principal, sin paradas en lugares solos, y lleguen directo al hospedaje.", ["tbd", "warn"]]
    ]
  },
  {
    date: "2027-01-15", dow: "Vie", title: "Recoger a Ariel y al lago",
    places: ["panajachel"],
    road: { label: "Desde Sololá · CA-1", dir: "in" },
    ask: "¿Dónde desayunamos de camino del aeropuerto La Aurora a Panajachel?",
    ev: [
      ["5:50", "Ariel aterriza en La Aurora", "Estar en el aeropuerto antes de que aterrice; después pasa migración y recoge maletas. Solo el aeropuerto (zona 13): no paseen por Ciudad de Guatemala.", []],
      ["Mañana", "Desayuno en el camino y directo al lago", "Lugar del desayuno: por definir. Ruta: Panamericana (CA-1) → Los Encuentros → Sololá → Panajachel.", ["tbd"]],
      ["Opcional", "Paseo corto en Antigua", "Solo si el grupo quiere: queda a ~1 h del aeropuerto. Salir de Antigua a más tardar a las 2:30 pm para llegar al lago con luz.", ["tbd", "warn"]],
      ["Antes de las 5:30 pm", "Llegar a Panajachel", "Si llegan temprano, pregunten al anfitrión si pueden entrar antes de la hora de check-in. No manejar de noche.", ["warn"]],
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
      ["Noche", "Salir a bailar", "En Panajachel, cerca de la casa: Sócrates, El Aleph o Chapiteau (Guía › Dónde bailar; confirmen que sigan abiertos). Ir y volver los seis juntos, caminando por la Calle Santander. Nada de lancha de noche.", ["warn"]]
    ]
  },
  {
    date: "2027-01-17", dow: "Dom", title: "San Juan La Laguna",
    places: ["panajachel", "san-juan", "panajachel"],
    ask: "¿Qué hacemos y dónde almorzamos en San Juan La Laguna?",
    ev: [
      ["9:00", "Desayuno y lancha a San Juan La Laguna", "Lo pidió Ariel. Q25 por persona en lancha pública; pregunten el precio antes de subir. Solo efectivo.", []],
      ["9:45", "Pasear San Juan", "Murales, cooperativas de tejido y chocolate.", []],
      ["12:30", "Regreso a Panajachel y almuerzo", "En la tarde el lago se pone picado: mejor volver antes del mediodía.", ["warn"]],
      ["Tarde", "Piscina y descanso en la casa", "", ["rest"]],
      ["Noche", "Última cena juntos en Panajachel", "", []]
    ]
  },
  {
    date: "2027-01-18", dow: "Lun", title: "Regreso",
    places: ["panajachel", "aurora", "san-cristobal"],
    road: { label: "Hacia Sololá · CA-1", dir: "out" },
    ask: "¿A qué hora salimos del lago para llegar a tiempo al aeropuerto?",
    ev: [
      ["Temprano", "Desayuno y salida del lago", "Del lago al aeropuerto: de 3 a 4 h según el tráfico en Chimaltenango (horas pico 7–9 am y 4–6 pm).", ["warn"]],
      ["Si el vuelo de Ariel sale después de las 4 pm", "Parada en Antigua", "Lago → Antigua 2.5–3 h, 2 h de paseo por el centro, Antigua → aeropuerto ~1 h.", ["tbd"]],
      ["Por confirmar", "Dejar a Ariel en La Aurora", "Depende de su vuelo de regreso. Llegar 3 h antes de un vuelo internacional.", ["tbd"]],
      ["Tarde", "Frontera y casa", "Cruzar con luz de día. Desde Antigua o el aeropuerto a San Cristóbal: pasar por Ciudad de Guatemala, evitar la hora pico (4–6 pm).", ["warn"]]
    ]
  }
];

/* Planes según el mood del día. safe = nota de seguridad para ese plan */
const MOODS = [
  { id: "tranqui", name: "Tranquilos", plans: [
    { t: "Tarde de piscina en la casa", n: "Con snacks del súper. Cero carro, cero lancha." },
    { t: "Desayuno largo sin alarma", n: "Cocinar en la casa o desayunar en Calle Santander." },
    { t: "Atardecer en el muelle de Panajachel", n: "A pocos minutos a pie.", safe: "Volver a la casa apenas oscurezca, en grupo." },
    { t: "Compras de artesanías en Calle Santander", n: "Regateen con amabilidad; precios en Guía › Precios." }
  ] },
  { id: "aventura", name: "Aventura", plans: [
    { t: "JetSki", n: "Selina Atitlán (Panajachel) alquila por hora. Precio: Dato no disponible.", safe: "Solo en la mañana: en la tarde sopla el xocomil." },
    { t: "Kayak en el lago", n: "Mejor temprano, con el lago calmado.", safe: "Chaleco puesto y cerca de la orilla." },
    { t: "Amanecer en la Nariz del Indio", n: "Tour de 4 am con transporte, Q100–150 por persona.", safe: "Solo con guía local: ha habido asaltos en senderos." }
  ] },
  { id: "fiesta", name: "Fiesta", plans: [
    { t: "Previa en la casa", n: "Compras en el súper de la Calle Principal antes de que oscurezca." },
    { t: "Bailar en Panajachel", n: "Sócrates, El Aleph o Chapiteau (confirmen que sigan abiertas).", safe: "Ir y volver los seis juntos, caminando por calles iluminadas. Nada de lancha ni carro de noche." }
  ] },
  { id: "pueblos", name: "Pueblos y cultura", plans: [
    { t: "San Juan La Laguna", n: "Murales, tejidos y chocolate. Lancha pública Q25.", safe: "Ir en la mañana y volver antes del mediodía." },
    { t: "Santiago Atitlán", n: "El pueblo más grande; Maximón con guía local.", safe: "De día y con guía." },
    { t: "Mercado de Chichicastenango", n: "Solo jueves y domingo; 1–1.5 h en carro cada lado.", safe: "Cuidado con carteristas; volver con luz." },
    { t: "Paseo corto por Antigua", n: "Solo de camino al aeropuerto (viernes o lunes, según el vuelo de Ariel).", safe: "No manejar de noche." }
  ] },
  { id: "comida", name: "Con hambre", plans: [
    { t: "Restaurantes de Calle Santander", n: "Lista con niveles de precio en Guía › Dónde comer." },
    { t: "Probar comida típica", n: "Pepián, kak'ik, caldo de res, tamales: Guía › Platos." },
    { t: "Cocinar todos en la casa", n: "Más barato. Súper y mercado en Guía › Supermercados." }
  ] },
  { id: "frio", name: "Día frío o lluvioso", plans: [
    { t: "Chocolate caliente y tejidos en San Juan", n: "Si el lago está calmado en la mañana." },
    { t: "Caldo o pepián para almorzar", n: "Comida caliente en un comedor de Panajachel." },
    { t: "Juegos y película en la casa", n: "Lleven cartas o un juego de mesa." }
  ] }
];

/* Supermercados y compras en Panajachel. Directorios en línea, sin fecha: confirmar horarios en el lugar. */
const SHOPS = {
  stores: [
    { name: "La Bodegona", where: "Calle Principal, frente al mercado municipal", what: "Supermercado grande: comida, bebidas, limpieza." },
    { name: "La Torre", where: "Calle Principal, casi enfrente de los Bomberos Voluntarios", what: "Supermercado de cadena." },
    { name: "Despensa Familiar", where: "Los directorios no coinciden en la dirección (Calle El Amate o Calle del Estadio)", what: "Cadena de precios bajos. Confirmen dónde queda al llegar." },
    { name: "Sandra's Market", where: "Calle Principal y otra en Calle Santander", what: "Tienda con productos para turistas." },
    { name: "Mercado municipal", where: "Parte alta de la Calle Principal", what: "Frutas y verduras más frescas y baratas. Mercado diario." }
  ],
  distance: "Distancia a la casa: Dato no disponible hasta elegir hospedaje. La Casa en Panajachel está a ~8 min a pie del lago; revisen el mapa de Airbnb.",
  safety: [
    "Hagan las compras de día. La Calle Principal y la Calle Santander son las calles céntricas y con más gente.",
    "De noche eviten calles laterales oscuras y las afueras del pueblo; si hay que salir, en grupo.",
    "En el mercado cuiden celulares y billeteras (hay carteristas en lugares llenos).",
    "Si van en carro, parqueen frente a la tienda y no dejen nada a la vista."
  ]
};

/* Lugares del mapa (x,y en el dibujo del lago: 400 de ancho × 340 de alto).
   side = de qué lado va el nombre (r derecha, l izquierda) */
const PLACES = {
  "panajachel":   { name: "Panajachel",        x: 292, y: 58,  side: "r", kind: "base",  desc: "Base práctica: más hoteles, restaurantes, cajeros y la salida de lanchas." },
  "santa-cruz":   { name: "Santa Cruz La Laguna", x: 200, y: 50, side: "l", kind: "visit", desc: "Pequeño, en la ladera; vistas y comida en los hoteles del muelle." },
  "san-marcos":   { name: "San Marcos La Laguna", x: 88, y: 102, side: "r", kind: "visit", desc: "Ambiente yoga y relajado; muelle para tirarse al lago." },
  "san-juan":     { name: "San Juan La Laguna", x: 74, y: 178,  side: "r", kind: "visit", desc: "Tejidos, tintes naturales, murales. Tranquilo y bonito para fotos." },
  "san-pedro":    { name: "San Pedro La Laguna", x: 96, y: 214, side: "r", kind: "visit", desc: "El pueblo con más fiesta del lago; de día está bien, de noche el regreso es en lancha privada. Lleven DUI original." },
  "santiago":     { name: "Santiago Atitlán",   x: 236, y: 262, side: "r", kind: "visit", desc: "El pueblo más grande; tradición tz'utujil y Maximón." },
  "chichi":       { name: "Chichicastenango",   x: 0,   y: 0,   kind: "trip",  desc: "Mercado jueves y domingo. Fuera del mapa, al norte." }
};

/* Lugares fuera del lago (para la ruta) */
const ROUTE = [
  { id: "san-cristobal", name: "Frontera San Cristóbal", note: "Recomendada para juntar Santa Tecla y Chalatenango en Santa Ana. Alternativa: Las Chinamas–Valle Nuevo." },
  { id: "aurora", name: "Aeropuerto La Aurora", note: "Zona 13, Ciudad de Guatemala. Recoger a Ariel el viernes 15 a las 5:50 am y dejarla el lunes 18." },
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
    "Camioneta: revisar frenos, llantas y refacción antes del viaje; la bajada de Sololá a Panajachel es empinada."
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
  { name: "Sócrates Disco / El Aleph / Chapiteau", town: "Panajachel", what: "Discotecas para bailar hasta tarde", cover: null, note: "La opción del plan: cerca de la casa y se vuelve caminando en grupo. Info de Fodor's, puede estar desactualizada: confirmen que sigan abiertas." },
  { name: "Bar Sublime", town: "San Pedro La Laguna", what: "DJ con bachata, salsa, reggaetón y house", cover: null, note: "No recomendado para este viaje: volver a Panajachel de noche es solo en lancha privada." },
  { name: "Calle Principal de bares", town: "San Pedro La Laguna", what: "Varios bares seguidos", cover: null, note: "No recomendado por la misma razón: lancha de noche." },
  { name: "Las Palmas", town: "Antigua Guatemala", what: "Salsa y bachata (jue y dom 9 pm) y música en vivo", cover: "Q30", note: "No entra en el plan: implicaría manejar o dormir fuera del lago. Cover según SalsaVida, 2026." },
  { name: "La Sin Ventura", town: "Antigua Guatemala", what: "Club de salsa con banda los fines de semana", cover: null, note: "No entra en el plan por la misma razón. Cierra lunes a miércoles." }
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
  "Dormir las 3 noches en el mismo lugar, en Panajachel o cerca: menos maletas en el carro y menos carretera.",
  "Ciudad de Guatemala: solo el aeropuerto (zona 13). No paseen ni se detengan en otras zonas.",
  "Salir a bailar solo en Panajachel, cerca de la casa, y volver los seis juntos. Nada de lancha ni carretera de noche.",
  "Carros: nada a la vista dentro, carga del palangana tapada y con candado, y parquear en lugar cerrado o vigilado.",
  "Moverse en lancha entre pueblos y llegar a todo antes de que oscurezca.",
  "No manejar de noche. Ruta Panamericana hacia Sololá.",
  "En lancha: chaleco puesto todo el trayecto, cruzar temprano antes del viento xocomil y no subir a lanchas sobrecargadas.",
  "Senderos y volcanes solo con guía local con gafete. Ha habido asaltos en algunos senderos: por eso la Nariz del Indio queda como opcional y con tour.",
  "No dejar bebidas solas ni aceptar invitaciones a fiestas privadas de desconocidos.",
  "Evitar tuk-tuks cuando se pueda (no están regulados); de noche, mejor caminar en grupo distancias cortas.",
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
  "Documentos": ["DUI", "Pasaporte (por si acaso)", "Licencia de conducir", "Tarjeta de circulación", "Carta poder notariada de Walter (camioneta)", "Prechequeo migratorio DGME", "Seguro de viaje / del carro"],
  "Dinero": ["Quetzales en billetes pequeños", "Dólares de respaldo", "Tarjeta de débito y de crédito"],
  "Ropa": ["Chumpa abrigada", "Suéter", "Pantalón largo", "Tenis cómodos", "Sandalias", "Traje de baño", "Outfit para bailar", "Gorra y lentes de sol"],
  "Salud": ["Bloqueador", "Repelente", "Pastillas para mareo (lancha)", "Medicinas personales", "Alcohol en gel"],
  "Carro": ["Revisión de frenos y llantas", "Llanta de repuesto y gata", "Triángulos", "Lona y candado para las maletas (si van atrás)", "Cargador de carro"],
  "Otros": ["Cargador y batería portátil", "Linterna (Nariz del Indio)", "Bolsa seca para el celular", "Botella de agua"]
};

/* Votaciones: ideas para que cada quien marque. id único. */
const VOTES = [
  { id: "jetski", t: "JetSki el sábado en la mañana" },
  { id: "bailar-pana", t: "Salir a bailar el sábado en Panajachel" },
  { id: "sanjuan", t: "Lancha a San Juan el domingo" },
  { id: "chichi", t: "Cambiar el domingo por el mercado de Chichicastenango" },
  { id: "nariz", t: "Amanecer en la Nariz del Indio (4 am, con guía)" },
  { id: "antigua", t: "Paseo corto por Antigua (opcional: viernes después de recoger a Ariel, o lunes)" },
  { id: "kayak", t: "Kayak en el lago" },
  { id: "piscina", t: "Una tarde completa de piscina sin planes" }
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
  ["Atitlán Vida: mercados y supermercados del lago", "https://atitlanvida.com/eat/markets-groceries/"],
  ["Pana tu Destino: supermercados y abarroterías", "https://panatudestino.com/index.php/super-mercados-y-abarroterias/"],
  ["SheRoamsSolo: seguridad en Panajachel", "https://www.sheroamssolo.com/safety/guatemala/panajachel"],
  ["ASISTUR 1500", "https://livinginguatemala.com/guides/asistur-1500-tourist-assistance-guatemala/"],
  ["Airbnb: casas de 3+ habitaciones con piscina en el lago (15–18 ene)", "https://www.airbnb.com/s/Lago-de-Atitlan--Guatemala/homes?min_bedrooms=3"],
  ["Hoteles en Panajachel con piscina (Booking)", "https://www.booking.com/pool/city/gt/panajachel-gt.html"]
];
