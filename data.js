/* ==========================================================
   DATOS DEL VIAJE: todo lo que se edita está aquí.
   Para cambiar algo, pídeselo a Claude Code o edita con cuidado
   (respeta comas y comillas).
   Precios: aproximados, con su fuente y fecha. Si no hay dato: null
   → la página muestra «Dato no disponible».
   ========================================================== */

const TRIP = {
  title: "Atitlán con la gente",
  // Salida: jueves 14 de Santa Tecla, 2:00 pm (Jenny y Milton salen de Chalatenango a las 12:00)
  start: "2027-01-14T14:00:00-06:00",
  end: "2027-01-18T23:59:00-06:00",
  tz: "America/Guatemala",
  // Tasa de respaldo si no hay internet (Banguat, mar 2026: 1 USD = Q7.66)
  fallbackRate: 7.66,
  fallbackRateNote: "Banguat, marzo 2026"
};

/* Clima en tiempo real (Open-Meteo): punto del pronóstico */
const WEATHER = { name: "Panajachel", lat: 14.7444, lon: -91.1556 };

/* Viajeros: agrega o quita personas aquí. color = su color fijo.
   couple = pareja (las cuentas se cuadran por pareja). car = en qué auto va (null = por definir) */
const PEOPLE = [
  { id: "jaime",  name: "Jaime",  color: "#E0A100", from: "Santa Tecla",   car: "walter", couple: "jaime-ariel" },
  { id: "ariel",  name: "Ariel",  color: "#D2557A", from: "Richmond (vuela desde Washington D.C.: Avianca AV655, llega vie 15 a las 5:50 am)", car: "walter", couple: "jaime-ariel" },
  { id: "angel",  name: "Angel",  color: "#2E8B57", from: "Santa Tecla",   car: "walter", couple: "angel-nicole" },
  { id: "nicole", name: "Nicole", color: "#7AA63A", from: "Santa Tecla",   car: "walter", couple: "angel-nicole" },
  { id: "jenny",  name: "Jenny",  color: "#2F7FC1", from: "Chalatenango",  car: "walter", couple: "jenny-milton" },
  { id: "milton", name: "Milton", color: "#1F4E8C", from: "Chalatenango",  car: "walter", couple: "jenny-milton" }
];

/* Un solo carro para todos. seats/driver = null → «Dato no disponible» / «por definir» */
const CARS = [
  { id: "walter", name: "Kia Sorento 2016 de Walter", driver: "Angel y Jaime (se turnan)", seats: 7, note: "Prestada por Walter, hermano de Ariel. Van todos juntos. 3 filas, 7 asientos: sobra uno. Equipaje: cada quien con maleta pequeña o mochila blanda, porque con la tercera fila arriba queda poco espacio atrás.", status: "confirmado" }
];

/* Pendientes del grupo: done:true cuando se resuelva.
   sec = sección de «Antes» a la que pertenece (su pastilla roja/verde sale de aquí) */
const PENDING = [
  { t: "Ariel aterriza en La Aurora el viernes 15 a las 5:50 am", done: true, sec: "grupo" },
  { t: "Vuelo de Ariel: Avianca AV655 llega el vie 15 a las 5:50 am; regreso Avianca AV654 sale el lun 18 a las 8:00 pm", done: true, sec: "grupo" },
  { t: "Lunes 18: el grupo sale del lago a las 6 am para dormir en El Salvador", done: true, sec: "grupo" },
  { t: "Camioneta de Walter: Kia Sorento 2016", done: true, sec: "grupo" },
  { t: "Kia Sorento con 3 filas: caben los 6", done: true, sec: "grupo" },
  { t: "Manejan Angel y Jaime, turnándose. Los dos llevan licencia vigente", done: true, sec: "frontera" },
  { t: "Carta poder notariada de Walter para sacar la camioneta del país, que mencione a Angel y a Jaime: en trámite. Llevar el original en la frontera", done: true, sec: "frontera" },
  { t: "Jueves 14: Jenny y Milton salen de Chalatenango a las 12:00 del mediodía; a las 2:00 pm salen los cinco de Santa Tecla", done: true, sec: "grupo" },
  { t: "Ruta: Santa Tecla → Las Chinamas–Valle Nuevo → Ciudad de Guatemala, ida y regreso. Plan B: San Cristóbal", done: true, sec: "frontera" },
  { t: "¿Dónde dormimos el jueves 14? Cerca de La Aurora, para recoger a Ariel a las 5:50 am", done: false, go: "#s-hospedaje", cta: "Votar", sec: "hospedaje" },
  { t: "Hospedaje: votar y reservar (máx. ~$300 por pareja)", done: false, go: "#s-hospedaje", cta: "Votar", sec: "hospedaje" },
  { t: "Antigua: no van. Del aeropuerto, directo al lago", done: true, sec: "grupo" },
  { t: "Grupo final: Jaime, Ariel, Angel, Nicole, Jenny y Milton", done: true, sec: "grupo" }
];

/* Tipos de gasto (para ver en qué se va el dinero) */
const EXPENSE_CATS = ["Hospedaje", "Gasolina", "Comida", "Lanchas", "Tours y entradas", "Fiesta", "Frontera y peajes", "Otros"];

/* Hospedaje: lo que buscamos y opciones para votar.
   stay = "jue" (jueves 14, 1 noche cerca de La Aurora) o "lago" (15–18 ene, 3 noches).
   air = tiempo en carro hasta la terminal de La Aurora, sin tráfico (OSRM con la ubicación aproximada del anuncio, 23 dic 2026).
   total = precio total que mostraba el sitio el 27 dic 2026 para nuestras fechas. per = total ÷ 3 cuartos. */
const LODGING = {
  status: "Aún sin reservar. Son dos reservas distintas: voten en las dos.",
  checked: "Precios y disponibilidad vistos en Airbnb y Booking el 27 dic 2026 (jueves: 14–15 ene, 5 personas; lago: 15–18 ene, 6 personas). Cambian rápido: revisen antes de reservar.",
  stays: {
    jue: { tab: "Jueves 14", place: "Aeropuerto", title: "Una noche cerca del aeropuerto", sub: "Del jueves 14 al viernes 15, 5 personas. Es solo una parada para recoger a Ariel a las 5:50 am: que sea barato, con parqueo y cerca. Van a llegar de noche: confirmen la hora de entrada antes de reservar. Los tiempos al aeropuerto son en carro y sin tráfico, con la ubicación aproximada de cada anuncio." },
    lago: { tab: "15 al 18", place: "Lago", title: "Tres noches en el lago", sub: "Del viernes 15 al lunes 18, los 6. Presupuesto: hasta unos $300 por pareja en total; más caro, solo si vale la pena." }
  },
  wants: [
    "Lago: mínimo 3 habitaciones, cada una con cama queen o king (una por pareja). Las «matrimoniales» de Airbnb son más pequeñas que una queen: no cuentan.",
    "Lago: un solo lugar para las 3 noches. De preferencia en Panajachel (de ahí salen las lanchas), pero sirve otro pueblo del lago si cumple todo lo demás.",
    "Que se llegue en carro hasta la puerta, con parqueo privado para la Kia. Santa Cruz y Jaibalito solo tienen acceso en lancha: no sirven.",
    "Seguro: portón o cámaras, parqueo cerrado para la camioneta y cerca del centro, para no andar de noche por calles solas.",
    "Piscina o jacuzzi si se puede. Con piscina y las camas correctas: Oasis frente al lago (Panajachel) y la villa de San Antonio Palopó, las dos más caras.",
    "Jueves: nada caro, es solo una parada. Cerca del aeropuerto (Ariel aterriza a las 5:50 am), con parqueo y entrada fácil de noche.",
    "Cancelación gratuita, por si cambia algo."
  ],
  options: [
    { id: "zona-12", stay: "jue", air: { min: 11, km: 6.3 }, name: "Apartamento acogedor en zona 12", town: "Ciudad de Guatemala · zona 12", site: "Airbnb",
      total: 56, per: 19, avail: "si", rating: "4.97 · 346 reseñas",
      url: "https://www.airbnb.com/rooms/50655286",
      pros: ["La más barata y con muchas reseñas muy buenas.", "3 cuartos: king, matrimonial y uno con 2 individuales.", "Parqueo techado gratis.", "El personal del edificio entrega el apartamento: no dependen del anfitrión.", "Cancelación gratis antes del 13 ene. Superanfitrión."],
      cons: ["Una de las parejas duerme en cama matrimonial, más pequeña que una queen.", "Máximo 5 personas: justo los que duermen el jueves."] },
    { id: "luna", stay: "jue", air: { min: 5, km: 2.5 }, name: "Apartamento Luna", town: "Ciudad de Guatemala · cerca del zoológico y del aeropuerto", site: "Airbnb",
      total: 72, per: 24, avail: "si", rating: "4.88 · 130 reseñas",
      url: "https://www.airbnb.com/rooms/1529058886521605891",
      pros: ["La más barata con cama grande en los 3 cuartos: queen, queen y king.", "Parqueo en el edificio.", "Llegada autónoma: sirve si llegan de noche.", "Superanfitrión; cancelación gratis antes del 9 ene."],
      cons: ["Zona exacta: Dato no disponible. Revisen el mapa antes de reservar."] },
    { id: "booking-aurora", stay: "jue", air: { min: 4, km: 1.5 }, name: "Apartamento Aeropuerto La Aurora", town: "Ciudad de Guatemala · zona 13", site: "Booking",
      total: 79, per: 40, avail: "si", rating: "9.2 en Booking · 95 reseñas",
      url: "https://www.booking.com/hotel/gt/apartamento-aeropuerto-la-aurora-guatemala.es.html",
      pros: ["El más cerca del aeropuerto.", "4 camas queen y un sofá cama, 2 baños.", "Parqueo privado gratis.", "Se paga al llegar; cancelación gratis antes del 13 ene.", "El precio ya incluye impuestos ($65 + $14)."],
      cons: ["Solo 2 cuartos: alguien comparte cuarto o usa el sofá cama.", "Hora límite para llegar de noche: Dato no disponible. Avisen al anfitrión."] },
    { id: "confort-z13", stay: "jue", air: { min: 5, km: 2.4 }, name: "Apartamento a 5 min del aeropuerto", town: "Ciudad de Guatemala", site: "Airbnb",
      total: 80, per: 27, avail: "si", rating: "4.98 · 209 reseñas",
      url: "https://www.airbnb.com/rooms/1498256991580791363",
      pros: ["Muy cerca del aeropuerto y con reseñas casi perfectas.", "3 cuartos: queen, matrimonial y matrimonial. También sofá cama.", "2 parqueos en el sótano del edificio y cámaras exteriores.", "Cancelación gratis antes del 13 ene. Superanfitrión."],
      cons: ["Dos camas son matrimoniales, más pequeñas que una queen.", "El edificio pide datos de los huéspedes antes de llegar."] },
    { id: "pamplona-z13", stay: "jue", air: { min: 5, km: 2.3 }, name: "Apartamento en Torre Pamplona", town: "Ciudad de Guatemala · zona 13", site: "Airbnb",
      total: 82, per: 27, avail: "si", rating: "4.93 · 175 reseñas",
      url: "https://www.airbnb.com/rooms/1521236537003235060",
      pros: ["En la misma zona del aeropuerto.", "3 cuartos, 3 camas y 2 baños.", "2 parqueos privados y cámaras exteriores.", "Llegada autónoma: sirve si llegan de noche.", "Superanfitrión."],
      cons: ["Tamaño de las camas: Dato no disponible. Pregunten antes de reservar.", "Cancelación gratis solo antes del 9 ene."] },
    { id: "obelisco", stay: "jue", air: { min: 8, km: 4.5 }, name: "Apartamento cerca del Obelisco", town: "Ciudad de Guatemala · cerca del Obelisco", site: "Airbnb",
      total: 89, per: 30, avail: "si", rating: "4.86 · 587 reseñas",
      url: "https://www.airbnb.com/rooms/52238812",
      pros: ["El que tiene más reseñas: muchos lo usan para ir al aeropuerto.", "3 cuartos: king, matrimonial y matrimonial. 2 baños.", "2 parqueos gratis en el edificio.", "Llegada autónoma con teclado: sirve si llegan de noche.", "Cancelación gratis antes del 13 ene. Superanfitrión."],
      cons: ["Dos camas son matrimoniales, más pequeñas que una queen."] },
    { id: "aero-z14", stay: "jue", air: { min: 9, km: 5.9 }, name: "Apartamento amplio cerca del aeropuerto", town: "Ciudad de Guatemala · zona 14", site: "Airbnb",
      total: 96, per: 32, avail: "si", rating: "4.74 · 97 reseñas",
      url: "https://www.airbnb.com/rooms/1535926065949596380",
      pros: ["3 cuartos con cama queen.", "Zona 14, cerca del aeropuerto.", "Parqueo en el edificio.", "Llegada autónoma; cancelación gratuita."],
      cons: ["Calificación un poco más baja que las otras."] },
    { id: "terraza-imperial", stay: "jue", air: { min: 8, km: 4.5 }, name: "Suites Terraza Imperial (hotel)", town: "Ciudad de Guatemala", site: "Booking",
      total: 251, per: 84, avail: "si", rating: "9.0 en Booking",
      url: "https://www.booking.com/hotel/gt/suites-terraza-imperial.es.html",
      pros: ["Hotel: 3 habitaciones, cada una con cama extragrande.", "Parqueo privado gratis.", "Cancelación gratis antes del 9 ene.", "El precio ya incluye impuestos ($206 + $45)."],
      cons: ["Más del doble que los apartamentos.", "Sin desayuno (de todos modos salen antes de las 5:30 am)."] },
    { id: "posada-volcanes", stay: "lago", name: "Posada de los Volcanes (hotel)", town: "Panajachel · a 1.1 km del centro", site: "Booking",
      total: 613, per: 204, avail: "si", rating: "8.7 en Booking · 167 reseñas",
      url: "https://www.booking.com/hotel/gt/posada-de-los-volcanes.es.html",
      pros: ["La más barata que cumple las camas: 3 habitaciones con cama queen y baño privado.", "Parqueo gratis.", "Desayuno por $5.", "El precio ya incluye impuestos ($502 + $111)."],
      cons: ["Esa tarifa no es reembolsable: si cambia algo, se pierde el dinero.", "Sin piscina, cocina ni sala propia: es hotel."] },
    { id: "casa-santander", stay: "lago", name: "Casa a una cuadra de la Calle Santander", town: "Panajachel · a 5 min a pie del lago", site: "Airbnb",
      total: 774, per: 258, avail: "si", rating: "4.68 · 336 reseñas",
      url: "https://www.airbnb.com/rooms/504208747559095364",
      pros: ["La casa más barata que cumple las camas: queen, queen y king.", "Parqueo dentro de la propiedad.", "A una cuadra de la Calle Santander: se camina a todo, también de noche."],
      cons: ["Sin piscina ni jacuzzi.", "Es casa adosada y está en zona movida: puede haber ruido. Lean las reseñas.", "Cancelación gratis solo 24 h; antes del 8 ene, reembolso parcial."] },
    { id: "perla-maya", stay: "lago", name: "Perla Maya Hotel (con piscina)", town: "Panajachel · a 1.1 km del centro", site: "Booking",
      total: 804, per: 268, avail: "si", rating: "8.0 en Booking · 392 reseñas",
      url: "https://www.booking.com/hotel/gt/perla-maya-panajachel.es.html",
      pros: ["Piscina y dentro del presupuesto.", "3 habitaciones, cada una con cama queen (una tiene además una individual).", "Desayuno incluido.", "Parqueo privado gratis.", "Cancelación gratis antes del 12 ene.", "El precio ya incluye impuestos ($659 + $145)."],
      cons: ["Es hotel: sin cocina ni sala propia para estar los seis.", "Calificación más baja que las casas."] },
    { id: "villa-serena-4", stay: "lago", name: "Villa Serena 4", town: "Panajachel · a 5 min a pie del lago", site: "Airbnb",
      total: 893, per: 298, avail: "si", rating: "4.89 · 143 reseñas",
      url: "https://www.airbnb.com/rooms/1017883343358089569",
      pros: ["Cumple las camas: king, queen y un cuarto con 2 queen.", "Parqueo dentro de la propiedad y cámaras exteriores.", "Jardín y barbacoa.", "Dentro del presupuesto."],
      cons: ["Sin piscina. Jacuzzi inflable por $50 extra, si está disponible: preguntar antes.", "Cancelación gratis solo 24 h; antes del 8 ene, reembolso parcial."] },
    { id: "villa-serena-1", stay: "lago", name: "Villa Serena 1", town: "A 5 min a pie del lago · Airbnb la ubica en Santa Catarina Palopó", site: "Airbnb",
      total: 893, per: 298, avail: "si", rating: "4.85 · 101 reseñas",
      url: "https://www.airbnb.com/rooms/1062289513425008322",
      pros: ["4 cuartos: uno king y tres queen (sobra uno).", "Dentro del presupuesto.", "2 parqueos dentro de la propiedad.", "Jardín y barbacoa. Superanfitrión."],
      cons: ["Sin piscina. Jacuzzi inflable por $50 extra, si está disponible: preguntar antes.", "Pregunten la ubicación exacta: sus otras villas están en Panajachel.", "Un huésped cuenta que los carros se bloquean en el parqueo: avisen que el lunes salen a las 6 am.", "Cancelación gratis solo 24 h; antes del 8 ene, reembolso parcial."] },
    { id: "san-pedro-lago", stay: "lago", name: "Casa frente al lago en San Pedro", town: "San Pedro La Laguna · al otro lado del lago", site: "Airbnb",
      total: 929, per: 310, avail: "si", rating: "4.78 · 130 reseñas",
      url: "https://www.airbnb.com/rooms/1147064426136921107",
      pros: ["4 cuartos: tres king y uno con 2 queen.", "Frente al lago, con aire acondicionado y azotea con billar.", "Superanfitrión."],
      cons: ["El plan está armado en Panajachel (JetSki, salir a bailar, lanchas): desde San Pedro se va en lancha y no se regresa de noche.", "Parqueo: Dato no disponible.", "Un poco arriba del presupuesto."] },
    { id: "oasis-pana", stay: "lago", name: "Oasis frente al lago (con piscina)", town: "Panajachel · frente al lago", site: "Airbnb",
      total: 1340, per: 447, avail: "si", rating: "4.88 · 125 reseñas",
      url: "https://www.airbnb.com/rooms/31878193",
      pros: ["Piscina privada al aire libre (con horario).", "Cumple las camas: 3 cuartos con cama queen (más una individual cada uno) y un cuarto extra con 2 individuales.", "Parqueo gratis dentro de la propiedad.", "En Panajachel, cerca de las lanchas."],
      cons: ["Unos $147 por pareja arriba del presupuesto.", "La piscina tiene horario: preguntar cuál.", "Cancelación gratis solo 24 h; antes del 8 ene, reembolso parcial."] },
    { id: "villa-sap", stay: "lago", name: "Villa con vista al lago (con piscina)", town: "San Antonio Palopó · a unos 20 min en carro de Panajachel", site: "Airbnb",
      total: 1443, per: 481, avail: "si", rating: "4.79 · 269 reseñas",
      url: "https://www.airbnb.com/rooms/22261883",
      pros: ["Piscina privada.", "6 cuartos, cuatro con queen o king: sobra espacio.", "Parqueo gratis dentro de la propiedad.", "Superanfitrión."],
      cons: ["La más cara: unos $181 por pareja arriba del presupuesto.", "Fuera de Panajachel: para salir de noche hay que manejar o pedir tuk-tuk; de noche, mejor no manejar por esa carretera.", "Política de cancelación: Dato no disponible, revisar antes de reservar."] }
  ],
  note: "Revisadas el 23 dic 2026 y descartadas por las camas: Casita Blanca ($443), Casa Valentín ($737), Chalet Soñares ($667) y Hotel Jotam ($885, con piscina; una de sus habitaciones trae matrimoniales). Descartadas por las camas (tienen cuartos sin queen): Casa en Panajachel, Villa en San Antonio Palopó, Villas d Coco y Pinar de Juanes. Cumplen las camas pero no están disponibles el 15–18 ene: Villa Serena 2 (Panajachel, se agotó; revisada el 27 dic 2026), La Ermita, Vistas al lago en las Rocosas y la villa con aguas termales (estas tres en Santa Catarina Palopó). Casa Valentina (Calle Santander, 6 cuartos, $823) no publica el tamaño de sus camas: habría que preguntar. Con piscina, revisadas el 23 dic 2026: Casa Monarca cumple las camas pero cuesta $1,915 (unos $638 por pareja); Vista Bella (San Antonio Palopó), Casa Bellavista (Cerro de Oro) y La KzonA (Cerro de Oro) solo tienen 2 cuartos con queen; La Villa Iglesias (Santiago, $1,078), Casa de la Bahía 2 (San Lucas Tolimán, $960) y Stone House (San Lucas Tolimán, $1,321) tienen piscina y parqueo pero no publican el tamaño de sus camas: habría que preguntar."
};

/* Itinerario. Cada día: eventos con hora, texto, nota y tags.
   places = paradas en orden (se dibuja la ruta de lancha). road = tramo en carro hacia/desde el norte.
   ask = pregunta sugerida para la IA ese día.
   tag "res" = hay que reservar · "warn" = ojo · "tbd" = por confirmar */
const DAYS = [
  /* ev: [hora, actividad, nota, etiquetas, consejo de seguridad] */
  {
    date: "2027-01-14", dow: "Jue", title: "Salida a Guatemala",
    places: [],
    ask: "¿Dónde dormimos seguros cerca del aeropuerto La Aurora?",
    ev: [
      ["12:00 pm", "Jenny y Milton salen de Chalatenango", "90 km hasta Santa Tecla, cerca de 1 h y media sin tráfico. Llegan entre 1:30 y 2:00 pm.", [], "Avisen en el grupo al salir y al llegar. Vayan ya almorzados y con las maletas listas para pasarlas a la Kia."],
      ["2:00 pm", "Salida de Santa Tecla en la Kia Sorento de Walter", "Van Jaime, Angel, Nicole, Jenny y Milton. Manejan Angel y Jaime, turnándose. Hasta la frontera son 106 km, cerca de 1 h 40 sin tráfico, por Ahuachapán. En la salida de Santa Tecla hay obras en Los Chorros: revisen esa semana si hay cierre.", ["warn"], "Tengan la camioneta cargada, con gasolina y revisada (llantas, frenos, luces y refacción) antes de que lleguen Jenny y Milton. Cada minuto cuenta para manejar menos de noche."],
      ["~4:00 pm", "Frontera Las Chinamas–Valle Nuevo (CA-8)", "Lleven DUI, pasaportes, licencias de Angel y Jaime, tarjeta de circulación original y la carta poder notariada de Walter. Tiempo en la fila: Dato no disponible. Ver Antes › Papeles, frontera y carretera.", ["warn"], "Todos los documentos en una carpeta con el que maneja. Cambien dinero en bancos o casas de cambio, no con cambistas en la calle."],
      ["~4:30 pm", "De la frontera a Ciudad de Guatemala", "121 km, unas 2 h y media sin tráfico: Valle Nuevo → Jalpatagua → Barberena → la ciudad. Oscurece cerca de las 6 pm: la segunda mitad será de noche. La CA-8 está en ampliación entre El Molino y la frontera (último reporte: octubre de 2026), así que puede tardar más.", ["warn"], "Sigan directo por la carretera principal, con seguros puestos y Waze abierto. Paren solo en gasolineras grandes e iluminadas. No se detengan si alguien les hace señas. Compartan la ubicación en vivo con un familiar."],
      ["7:00–8:00 pm", "Llegar al hospedaje cerca de La Aurora", "Lugar por definir. La hora es un estimado: depende de la fila en la frontera, las obras y el tráfico al entrar a la ciudad.", ["tbd", "warn"], "Directo al hospedaje, sin paradas en la ciudad. Avisen al anfitrión que llegan de noche. Parqueen adentro o en parqueo vigilado."]
    ]
  },
  {
    date: "2027-01-15", dow: "Vie", title: "Recoger a Ariel y al lago",
    places: ["panajachel"],
    road: { label: "Desde Sololá · CA-1", dir: "in" },
    ask: "¿Dónde desayunamos de camino del aeropuerto La Aurora a Panajachel?",
    ev: [
      ["5:50", "Ariel aterriza en La Aurora (Avianca AV655)", "Sale de Washington D.C. a las 2:30 am, vuelo directo de 4 h 20 min. Estar en el aeropuerto antes de que aterrice; después pasa migración y recoge maletas.", [], "Espérenla en el área de llegadas o en el parqueo oficial. No acepten ayuda de desconocidos con las maletas. Solo el aeropuerto (zona 13): no paseen por Ciudad de Guatemala."],
      ["Mañana", "Desayuno en el camino y directo al lago", "Lugar del desayuno: por definir. Ruta: Panamericana (CA-1) → Los Encuentros → Sololá → Panajachel.", ["tbd"], "Paren en restaurantes con parqueo vigilado sobre la CA-1, no a la orilla de la carretera."],
      ["Antes de las 5:30 pm", "Llegar a Panajachel", "Si llegan temprano, pregunten al anfitrión si pueden entrar antes de la hora de check-in.", ["warn"], "La bajada de Sololá a Panajachel es empinada: marcha baja y sin pegarse al de adelante. No manejar de noche."],
      ["Tarde", "Descanso: ducha y siesta", "Fue un día largo de carretera. Nada más planeado.", ["rest"]],
      ["Noche", "Cena tranquila cerca de la casa", "Calle Santander está a pocos minutos a pie.", [], "Ir y volver en grupo por calles iluminadas."]
    ]
  },
  {
    date: "2027-01-16", dow: "Sáb", title: "Amanecer en el Rostro Maya y San Juan",
    places: ["panajachel", "rostro-maya", "san-juan", "panajachel"],
    ask: "¿Qué tour al Rostro Maya recoge en Panajachel y cuánto cobra?",
    ev: [
      ["4:00 am", "Tour al Rostro Maya (Nariz del Indio)", "Con tour que los recoja en la casa en carro: a esa hora no hay lanchas públicas (la primera sale a las 7 am). Subida corta pero empinada, 30–45 min desde Santa Clara La Laguna. Tours locales con transporte Q100–200 por persona (livinginguatemala, 2026); en páginas como Expedia, $35–88. Lleven linterna, chumpa y efectivo para la entrada (precio: Dato no disponible).", ["res", "warn"], "Reserven con un operador con buenas reseñas y guía local con gafete, y confirmen quién los recoge. Nunca suban por su cuenta de noche: ha habido asaltos en senderos. Un operador no lo recomienda a personas con asma."],
      ["Amanecer", "Ver salir el sol sobre el lago y los volcanes", "Si el pronóstico de la noche anterior dice nublado, mejor cambiar el día: con nubes no se ve nada.", ["tbd"], "Quédense con el guía y lejos de la orilla del barranco para las fotos."],
      ["8:30", "Bajar a San Juan La Laguna y desayunar", "El cerro queda arriba de San Juan. Pidan al tour que los deje ahí en vez de volver a Panajachel.", [], "Bajen por el camino que indique el guía, todos juntos."],
      ["9:30", "Pasear San Juan sin prisa", "Lo pidió Ariel. Escojan una o dos cosas, no todo: ver cómo tiñen y tejen el algodón en una cooperativa (en MayAchik' el recorrido de 20 min es gratis, según livinginguatemala), probar chocolate o café, y caminar entre los murales.", [], "Celular y billetera en bolsa de adelante. Pregunten el precio antes de comprar o subirse a un tuk-tuk."],
      ["11:30", "Lancha pública de regreso a Panajachel", "Q25 por persona; pregunten el precio antes de subir.", ["warn"], "Chaleco puesto todo el viaje y no suban a lanchas sobrecargadas. Vuelvan antes del mediodía, cuando el lago se pone picado."],
      ["Tarde", "Siesta", "Madrugaron. Descansen para la noche.", ["rest"]],
      ["Noche", "Salir a bailar", "En Panajachel, cerca de la casa: Sócrates, El Aleph o Chapiteau (Tips › Dónde bailar; confirmen que sigan abiertos).", ["warn"], "Ir y volver los seis juntos caminando por la Calle Santander. No dejen bebidas solas, lleven poco efectivo y una sola tarjeta. Nada de lancha de noche."]
    ]
  },
  {
    date: "2027-01-17", dow: "Dom", title: "San Marcos y Casa del Mundo, con calma",
    places: ["panajachel", "san-marcos", "jaibalito", "panajachel"],
    ask: "¿La Casa del Mundo recibe visitas de día y cuánto cuesta?",
    ev: [
      ["8:30", "Lancha pública a San Marcos La Laguna", "Q25 por persona, 20–25 min (livinginguatemala, 2026). Salen cada 20–30 min, sin horario fijo: si se levantan más tarde, toman la siguiente.", [], "Chaleco puesto. Si el lago amanece picado, no vayan: quédense en Panajachel."],
      ["9:00", "Desayuno y paseo por San Marcos", "El pueblo tranquilo del yoga: callecitas a pie, cafés y tiendas. Si quieren, la reserva Cerro Tzankujil queda a unos 5 min del muelle, con senderito y vista al lago. Entrada: unos Q20–25 en efectivo, por confirmar; horario del domingo: Dato no disponible.", ["tbd"], "Lleven efectivo desde Panajachel. En el cerro, tenis: el sendero puede estar resbaloso. De día y en grupo."],
      ["11:15", "Lancha a Jaibalito: La Casa del Mundo", "Queda en la misma ruta de regreso a Panajachel. Hotel en un risco al que solo se llega en lancha. Una guía sin fecha dice que dan pase de día por Q50 con acceso al restaurante y a la zona para nadar: confirmen con el hotel antes de ir. Si están a gusto en San Marcos, quédense a almorzar ahí y sáltense esta parada.", ["tbd", "res"], "Chaleco puesto. Pregunten el precio antes de subir y a qué hora pasan las lanchas de regreso."],
      ["11:30", "Nadar, tirarse al lago y almorzar", "", [], "El agua es fría y honda. Salten solo los que nadan bien, de a uno y con alguien mirando. Nada de alcohol antes de tirarse."],
      ["1:30 pm", "Regreso a Panajachel", "Antes de que el viento ponga el lago picado.", ["warn"], "Chaleco puesto todo el viaje."],
      ["Tarde", "Descanso y maletas", "Dejen las maletas hechas: el lunes salen a las 6 am.", ["rest"]],
      ["Noche", "Última cena juntos en Panajachel", "Cena temprano para dormir bien antes de la carretera.", [], "Ir y volver caminando en grupo. Los que manejan el lunes, sin alcohol."]
    ]
  },
  {
    date: "2027-01-18", dow: "Lun", title: "Regreso a El Salvador",
    places: ["panajachel", "aurora", "las-chinamas"],
    road: { label: "Hacia Sololá · CA-1", dir: "out" },
    ask: "¿Cuánto se tarda hoy de La Aurora a la frontera Valle Nuevo–Las Chinamas?",
    ev: [
      ["6:00 am", "Salida del lago con la primera luz", "La meta: que todos duerman en El Salvador. Desayuno para llevar o en el camino. Lago → aeropuerto: 3 a 4 h (horas pico en Chimaltenango 7–9 am).", ["warn"], "Carguen la camioneta en la mañana, no la noche anterior. Turnos de manejo cortos entre Angel y Jaime."],
      ["~10:00 am", "Dejar a Ariel en La Aurora", "La llevamos al aeropuerto. Su vuelo Avianca AV654 sale a las 8:00 pm.", [], "Déjenla en el área de salidas. Del aeropuerto, directo a la carretera: sin paradas en otras zonas de la ciudad."],
      ["Mediodía", "Del aeropuerto a la frontera Valle Nuevo–Las Chinamas", "121 km, unas 2 h y media sin tráfico, por Barberena y Jalpatagua (CA-8, con obras de ampliación). Almuercen en el camino.", ["warn"], "Paren solo en gasolineras o restaurantes grandes con parqueo. No recojan a nadie y no se detengan si alguien les hace señas en la carretera."],
      ["Tarde", "Cruzar la frontera", "Prechequeo migratorio de la DGME hecho antes. Tiempo en la fila: Dato no disponible.", [], "Documentos a mano y dinero guardado. Nada de cambistas ni tramitadores en la calle."],
      ["Antes de las 6 pm", "Llegar a Santa Tecla", "De la frontera son 106 km, cerca de 1 h 40 sin tráfico, por Ahuachapán. Ahí se quedan Jaime, Angel y Nicole.", ["warn"], "Revisen en Waze si hay cierre en Los Chorros antes de cruzar la frontera."],
      ["Después", "Jenny y Milton siguen a Chalatenango", "90 km, cerca de 1 h y media sin tráfico. Solo si alcanzan a llegar con luz.", ["warn"], "Si llegan a Santa Tecla después de las 4 pm, mejor duerman ahí y sigan el martes temprano. Avisen en el grupo al llegar a su casa."]
    ]
  }
];

/* Planes según el ánimo del grupo, por día.
   on = { día del mes: cuándo hacerlo ese día }. Un plan solo sale en los días que tiene en "on".
   Un ánimo sin planes ese día no se muestra. safe = nota de seguridad para ese plan */
const MOODS = [
  { id: "tranqui", name: "Tranquilos", plans: [
    { t: "Dormir temprano", n: "Descansen, sobre todo los que manejan.", on: { 14: "En la noche: el viernes hay que estar en el aeropuerto antes de las 5:50 am." } },
    { t: "Desayuno largo sin alarma", n: "Cocinar en la casa o desayunar en Calle Santander.", on: { 16: "En la mañana, si deciden no ir al Rostro Maya.", 17: "En la mañana, en lugar de San Marcos o antes de tomar una lancha más tarde." } },
    { t: "Tarde de descanso en la casa", n: "Con snacks del súper. Cero carro, cero lancha.", on: { 15: "En la tarde, al llegar de la carretera.", 16: "En la tarde, después de madrugar.", 17: "En la tarde, y dejan las maletas hechas." } },
    { t: "Compras de artesanías en Calle Santander", n: "Regateen con amabilidad; precios en Tips › Precios útiles.", on: { 15: "En la tarde, si llegan con tiempo.", 16: "En la tarde, después de la siesta.", 17: "En la tarde: última oportunidad para los recuerdos." } },
    { t: "Atardecer en el muelle de Panajachel", n: "A pocos minutos a pie. En enero oscurece cerca de las 6 pm.", safe: "Volver a la casa apenas oscurezca, en grupo.", on: { 15: "Antes de las 6 pm, si ya llegaron.", 16: "Antes de las 6 pm, después de la siesta.", 17: "Antes de las 6 pm, para despedirse del lago." } }
  ] },
  { id: "aventura", name: "Aventura", plans: [
    { t: "Amanecer en el Rostro Maya (Nariz del Indio)", n: "Tour de 4 am que recoge en la casa, Q100–200 por persona con transporte (inicio de 2026).", safe: "Solo con tour y guía local con gafete: ha habido asaltos en senderos. Nunca subir por su cuenta de noche.", on: { 16: "4:00 am. Es el plan del día.", 17: "4:00 am, solo si el sábado amaneció nublado y lo cambiaron." } },
    { t: "Tirarse al lago en La Casa del Mundo", n: "Jaibalito, solo en lancha (~20 min). Pase de día Q50 según una guía sin fecha: confirmar.", safe: "Solo los que nadan bien, sin alcohol, y volver antes del viento de la tarde.", on: { 17: "11:30 am, después de San Marcos. Es el plan del día." } },
    { t: "Plataforma de Cerro Tzankujil", n: "San Marcos La Laguna: senderito y salto al lago. Horario del domingo: Dato no disponible.", safe: "De día, en grupo, chaleco en la lancha.", on: { 17: "En la mañana, durante el paseo por San Marcos." } },
    { t: "JetSki", n: "Selina Atitlán (Panajachel) alquila por hora. Precio: Dato no disponible.", safe: "Solo en la mañana: en la tarde sopla el xocomil. Chaleco siempre, nada de alcohol y lejos de lanchas y nadadores. Revisen el equipo y pregunten qué cubre el depósito antes de firmar.", on: { 17: "En la mañana, en lugar de San Marcos." } },
    { t: "Tirolesas en la Reserva Natural Atitlán", n: "En Panajachel, sin lancha. Q375 o Q490 con entrada. Detalles en Tips › Planes turísticos.", safe: "Confirmen el límite de peso al reservar.", on: { 16: "Solo si no van al Rostro Maya: salida de 9 u 11 am.", 17: "Salida de 9 u 11 am, en lugar de San Marcos." } },
    { t: "Parapente", n: "Q650–900 por persona. Reserven al menos un día antes.", safe: "Pidan la certificación del piloto. Con viento, no.", on: { 17: "Entre 8 y 11 am, en lugar de San Marcos." } },
    { t: "Kayak en el lago", n: "Mejor temprano, con el lago calmado.", safe: "Chaleco puesto y cerca de la orilla.", on: { 16: "Temprano, solo si no van al Rostro Maya.", 17: "Temprano, en lugar de San Marcos." } }
  ] },
  { id: "fiesta", name: "Fiesta", plans: [
    { t: "Brindis de bienvenida en la casa", n: "Compras en el súper de la Calle Principal antes de que oscurezca.", on: { 15: "En la noche, cortito: el sábado salen a las 4 am al Rostro Maya." } },
    { t: "Previa en la casa", n: "Compras en el súper de la Calle Principal antes de que oscurezca.", on: { 16: "En la noche, antes de salir a bailar." } },
    { t: "Bailar en Panajachel", n: "Sócrates, El Aleph o Chapiteau (confirmen que sigan abiertas).", safe: "Ir y volver los seis juntos, caminando por calles iluminadas. Nada de lancha ni carro de noche.", on: { 16: "En la noche. Es la noche de fiesta del viaje." } },
    { t: "Brindis de despedida en la casa", n: "Después de la última cena juntos.", safe: "Angel y Jaime manejan el lunes: sin alcohol.", on: { 17: "En la noche, temprano: el lunes salen a las 6 am." } }
  ] },
  { id: "pueblos", name: "Pueblos y cultura", plans: [
    { t: "San Juan La Laguna", n: "Murales, tejidos y chocolate. Lancha pública Q25.", safe: "Ir en la mañana y volver antes del mediodía.", on: { 16: "8:30 a 11:30 am, al bajar del Rostro Maya. Es el plan del día." } },
    { t: "San Marcos La Laguna", n: "Cafés, callecitas a pie y el Cerro Tzankujil. Lancha pública Q25, 20–25 min.", safe: "Ir en la mañana y con efectivo.", on: { 17: "Desde las 9:00 am. Es el plan del día." } },
    { t: "Santa Catarina Palopó", n: "Casas pintadas a 10 min de Panajachel. Paseo corto.", safe: "Ir y volver de día; tuk-tuk o lancha acordando el precio antes.", on: { 16: "En la mañana, solo si no van al Rostro Maya ni a San Juan.", 17: "En la mañana, en lugar de San Marcos." } },
    { t: "Santiago Atitlán", n: "El pueblo más grande; Maximón con guía local.", safe: "De día y con guía.", on: { 17: "En la mañana, en lugar de San Marcos." } },
    { t: "Mercado de Chichicastenango", n: "Solo jueves y domingo; 1–1.5 h en carro cada lado.", safe: "Cuidado con carteristas; volver con luz.", on: { 17: "Desde temprano, en lugar de San Marcos y Casa del Mundo." } }
  ] },
  { id: "comida", name: "Con hambre", plans: [
    { t: "Almorzar antes de salir", n: "Así no hay que parar en la carretera.", on: { 14: "Antes de las 2:00 pm: Jenny y Milton en Chalatenango, los demás en Santa Tecla." } },
    { t: "Cenar en el hospedaje", n: "Lleven algo de comer desde El Salvador o pidan a domicilio.", safe: "No salgan a caminar de noche por la ciudad.", on: { 14: "En la noche, al llegar (7:00–8:00 pm)." } },
    { t: "Desayuno en la carretera", n: "Lugar por definir.", safe: "Restaurantes con parqueo vigilado sobre la CA-1.", on: { 15: "En la mañana, después de recoger a Ariel." } },
    { t: "Restaurantes de Calle Santander", n: "Lista con niveles de precio en Tips › Dónde comer.", on: { 15: "En la noche, cena tranquila.", 16: "En la noche, antes de bailar.", 17: "En la noche: última cena juntos." } },
    { t: "Probar comida típica", n: "Pepián, kak'ik, caldo de res, tamales: Tips › Dónde comer.", on: { 15: "En la cena.", 16: "Al almuerzo, de vuelta de San Juan.", 17: "Al almuerzo o en la última cena." } },
    { t: "Cocinar todos en la casa", n: "Más barato. Súper y mercado en Tips › Supermercados.", on: { 15: "En la noche, si no quieren salir.", 16: "Al almuerzo, antes de la siesta.", 17: "En la noche, para acabar lo que quede del súper." } },
    { t: "Desayuno para llevar", n: "Déjenlo listo el domingo en la noche.", on: { 18: "6:00 am, al salir del lago." } },
    { t: "Almuerzo en el camino", n: "Lugar por definir.", safe: "Solo restaurantes grandes o gasolineras con parqueo.", on: { 18: "Al mediodía, después de dejar a Ariel en el aeropuerto." } }
  ] },
  { id: "frio", name: "Frío o lluvia", plans: [
    { t: "Chocolate caliente y tejidos en San Juan", n: "Si el lago está calmado en la mañana.", on: { 16: "En la mañana, aunque cancelen el Rostro Maya por nubes." } },
    { t: "Caldo o pepián para almorzar", n: "Comida caliente en un comedor de Panajachel.", on: { 15: "Al llegar, si todavía es hora de almuerzo.", 16: "Al mediodía, de vuelta de San Juan.", 17: "Al mediodía, si no salen en lancha." } },
    { t: "Juegos y película en la casa", n: "Lleven cartas o un juego de mesa.", on: { 15: "En la noche.", 16: "En la tarde o en la noche, si no salen a bailar.", 17: "En la tarde o en la noche, con las maletas ya hechas." } }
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
  "santa-cruz":   { name: "Santa Cruz La Laguna", x: 200, y: 50, side: "r", kind: "visit", desc: "Pequeño, en la ladera; vistas y comida en los hoteles del muelle. Hay kayak y buceo en el lago." },
  "san-marcos":   { name: "San Marcos La Laguna", x: 88, y: 102, side: "r", kind: "visit", desc: "Ambiente yoga y relajado. Reserva Cerro Tzankujil: senderito y plataforma para tirarse al lago (entrada: unos Q20–25 en efectivo, por confirmar)." },
  "san-juan":     { name: "San Juan La Laguna", x: 74, y: 178,  side: "r", kind: "visit", desc: "Tejidos con tintes naturales, chocolate, café y murales. Tranquilo y bonito para fotos. Abajo del Rostro Maya." },
  "san-pedro":    { name: "San Pedro La Laguna", x: 96, y: 214, side: "r", kind: "visit", desc: "El pueblo con más fiesta del lago; de día está bien, de noche el regreso es en lancha privada. Lleven DUI original." },
  "santiago":     { name: "Santiago Atitlán",   x: 236, y: 262, side: "r", kind: "visit", desc: "El pueblo más grande; capital tz'utujil, mercado y Maximón (visitarlo con guía local, se deja una ofrenda o propina)." },
  "jaibalito":    { name: "Jaibalito", x: 160, y: 56, side: "l", kind: "visit", desc: "Aquí está La Casa del Mundo. Pueblito sin carretera; el hotel está en un risco, con restaurante y muelle para nadar y tirarse al lago. Solo en lancha." },
  "rostro-maya":  { name: "Rostro Maya",       x: 44,  y: 150, side: "r", kind: "visit", desc: "Cerro arriba de San Juan y Santa Clara La Laguna (2,200 m). La vista de amanecer más famosa del lago. Solo con tour y guía local." },
  "santa-catarina": { name: "Santa Catarina", x: 330, y: 92, side: "l", kind: "visit", desc: "Santa Catarina Palopó, a 10 min de Panajachel. Casas pintadas con diseños de tejidos; buen paseo corto de mañana." },
  "chichi":       { name: "Chichicastenango",   x: 0,   y: 0,   kind: "trip",  desc: "Mercado jueves y domingo. Fuera del mapa, al norte." }
};

/* Lugares fuera del lago (para la ruta), en orden de ida */
const ROUTE = [
  { id: "santa-tecla", name: "1. Santa Tecla: punto de salida", note: "Jenny y Milton salen de Chalatenango a las 12:00 y llegan entre 1:30 y 2:00 pm (90 km). A las 2:00 pm salen los cinco en la Kia. De Santa Tecla a la frontera, por Ahuachapán: 106 km, cerca de 1 h 40 sin tráfico." },
  { id: "las-chinamas", name: "2. Frontera Las Chinamas–Valle Nuevo", note: "La ruta más corta en Guatemala: 121 km y 2 h 30 a la capital, contra 165 km y 3 h por San Cristóbal (tiempos oficiales de 2020, sin tráfico). Migración atiende 24 horas; la aduana salvadoreña, de 5 am a medianoche." },
  { id: "aurora", name: "3. Aeropuerto La Aurora", note: "Zona 13, Ciudad de Guatemala. El jueves duermen cerca. Recoger a Ariel el vie 15 a las 5:50 am (AV655) y dejarla el lun 18 en la mañana, de camino a la frontera (su vuelo AV654 sale a las 8:00 pm)." },
  { id: "lago", name: "4. Al lago", note: "Panamericana (CA-1): Chimaltenango → Los Encuentros → Sololá → Panajachel. A veces hay bloqueos en Los Encuentros (hubo uno el 10 dic 2026): revisen @ProvialOficial antes de salir." },
  { id: "regreso", name: "5. Regreso", note: "Lago → La Aurora → Valle Nuevo–Las Chinamas → Santa Tecla. Jenny y Milton siguen a Chalatenango solo si alcanzan a llegar con luz; si no, duermen en Santa Tecla." },
  { id: "san-cristobal", name: "Plan B: frontera San Cristóbal", note: "Si hay cierre o mucho atraso en la CA-8. Es más larga: a La Hora le tomó unas 4 h y media en octubre de 2024, con la carretera en mal estado. La SAT no publica ahí permiso de turista para carros: confirmen antes." }
];

/* Frontera y auto. Fuentes: elsalvador.com y livinginguatemala.com (2026). Confirmar antes de salir. */
const BORDER = {
  docs: [
    "DUI vigente (CA-4: no hace falta pasaporte entre El Salvador y Guatemala).",
    "Licencia de conducir vigente del que maneja.",
    "Tarjeta de circulación original del vehículo.",
    "Si el carro no está a nombre de quien maneja: autorización notarial del dueño que permita sacarlo del país. Sin ella pueden retener el carro.",
    "Prechequeo migratorio en línea de la DGME (permiso digital con código QR).",
    "Pasaporte, sobre todo Angel y Jaime: puede hacer falta para el permiso del carro, y en San Pedro La Laguna han pedido documento original.",
  ],
  tips: [
    "Jenny y Milton salen de Chalatenango a las 12:00 y todos salen juntos de Santa Tecla a las 2:00 pm. Con la Kia ya cargada, no se pierde tiempo.",
    "Crucen con luz y no se detengan cerca de la frontera: el Reino Unido advierte de ataques a vehículos en esa zona, sobre todo del lado de Guatemala y a carros con placas salvadoreñas (nov 2026).",
    "Antes de salir, comparen en Waze Las Chinamas y San Cristóbal: hay obras en la CA-8 (Guatemala) y en Los Chorros (Santa Tecla).",
    "Lleven efectivo en dólares y quetzales para posibles cobros en frontera (montos: Dato no disponible).",
    "Ruta al lago: Panamericana (CA-1) hacia Sololá. Eviten la ruta Godínez–Patzún y la de Cocales–San Lucas Tolimán.",
    "En enero oscurece cerca de las 6 pm. El jueves el último tramo a Ciudad de Guatemala será de noche: vayan directo y sin paradas. El resto del viaje, nada de carretera de noche.",
    "Camioneta: revisar frenos, llantas y refacción antes del viaje; la bajada de Sololá a Panajachel es empinada."
  ],
  note: "Permiso de Guatemala para carros extranjeros de turismo: Q160, según livinginguatemala.com (dic 2026). No está claro si aplica a placas salvadoreñas: confirmen con SAT Guatemala o en la frontera."
};

/* Comida. try = qué pedir, según guías y reseñas (null = Dato no disponible). price = nivel ($, $$, $$$) según livinginguatemala.com (dic 2026). Sin precios de menú publicados. */
const FOOD = [
  { name: "Puestos del Mercado Municipal", town: "Panajachel", what: "Pepián, jocón, rellenitos", try: "pepián, jocón o hilachas, y rellenitos de postre.", price: "$", note: "Lo más auténtico y barato." },
  { name: "La Cocina de Sara", town: "Panajachel", what: "Comida casera guatemalteca", try: "el pepián con pollo.", price: "$", note: "" },
  { name: "Posada de Don Rodrigo", town: "Panajachel", what: "Pepián, kak'ik, comida típica", try: "el kak'ik o el pepián.", price: "$$", note: "Buena para probar platos típicos." },
  { name: "El Patio", town: "Panajachel", what: "Guatemalteca e internacional, menú del día", try: "el pepián.", price: "$$", note: "Clásico de locales para pepián." },
  { name: "Guajimbo's", town: "Panajachel · Calle Santander", what: "Parrilla, carnes", try: "la parrillada, con pan de ajo y salsa de hongos (se cobra aparte).", price: "$$", note: "A veces con música en vivo." },
  { name: "Hana", town: "Panajachel · Calle Santander", what: "Japonés: sushi y ramen", try: "gyozas, tempura de camarón y tonkotsu don. El sushi tiene reseñas divididas.", price: "$$", note: "Abre a las 12 pm (Google Maps, nov 2026)." },
  { name: "Sunset Café", town: "Panajachel · orilla del lago", what: "Cena casual con vista", try: "la comida mexicana, que es su fuerte según Fodor's. Plato exacto: Dato no disponible.", price: "$$", note: "Para el atardecer. Lleguen unos 90 min antes para alcanzar mesa en la terraza." },
  { name: "Sky Café", town: "Panajachel", what: "Café en azotea con vista al volcán", try: null, price: "$$", note: "Va bien para desayunar." },
  { name: "Crossroads Café", town: "Panajachel", what: "Café de especialidad, brunch", try: "el burrito de desayuno o el bowl de açaí. En reseñas también alaban el pastel de zanahoria.", price: "$", note: "Cerrado los domingos; lunes a sábado, 9 am–6 pm (Google Maps, oct 2026)." },
  { name: "Circus Bar", town: "Panajachel", what: "Pizza, bar, música en vivo", try: "la pizza (es grande, para compartir) o los ravioles.", price: "$$", note: "Todos los días, mediodía a medianoche (Google Maps, oct 2026)." },
  { name: "Hotel Atitlán (restaurante)", town: "Panajachel · extremo norte", what: "Cena elegante junto al lago", try: null, price: "$$$", note: "Si quieren una noche especial. Tiene brunch de fin de semana (OpenTable)." }
];
const PRICE_LEVELS = { "$": "Económico", "$$": "Gama media", "$$$": "Alta gama" };

const DISHES = ["Pepián", "Kak'ik", "Jocón", "Rellenitos", "Chuchitos", "Tamales", "Mojarra frita del lago", "Atol de elote", "Café de Atitlán", "Pollo Campero (sí, también)"];

/* Planes turísticos fuera del itinerario, en orden de recomendación.
   Fuente principal: livinginguatemala.com (dic 2026). when = en qué día del viaje cabe */
const TOURS = [
  { name: "Tirolesas en la Reserva Natural Atitlán", price: "Q375 (X-Tremos) o Q490 (Ultra X-Tremos), con entrada incluida", what: "En Panajachel: no hace falta lancha. 8 cables en 1 h 30, o 7 cables en casi 2 h. Salidas a las 9, 11, 1 y 3; lleguen 30 min antes. Precios del 3 dic 2026.", when: "domingo en la mañana, en lugar de San Marcos.", safe: "Hay límite de peso y la información no coincide (220 o 250 lb): confirmen al reservar." },
  { name: "Senderos de la Reserva Natural Atitlán", price: "Q90 por adulto", what: "Caminatas de 20 min a 1 h, para ir con calma. Abre todos los días de 8 am a 5 pm. Precio de nov 2026.", when: "domingo en la mañana, o el sábado si no van al Rostro Maya.", safe: "Vayan de día y en grupo." },
  { name: "Tour de café en San Juan (cooperativa La Voz)", price: "Cerca de Q175 por persona", what: "Dura de 60 a 90 min. El precio viene de un viajero en 2024: pregunten antes.", when: "sábado, durante el paseo por San Juan. Escojan esto o los tejidos, para no correr.", safe: "Regresen en lancha antes del mediodía." },
  { name: "Tejidos en San Juan", price: "Recorrido de 20 min gratis; talleres de Q65 a Q275", what: "Ven cómo tiñen y tejen el algodón. El taller corto dura 1 h.", when: "sábado, durante el paseo por San Juan." },
  { name: "Parapente sobre el lago", price: "Q650–900 por persona", what: "Vuelo de 15 a 35 min con piloto. Mejor entre 8 y 11 am. Reserven al menos un día antes.", when: "domingo en la mañana, en lugar de San Marcos.", safe: "En Guatemala no hay una regulación formal: pidan la certificación del piloto y pregunten por el seguro. Si hay viento, no vuelen." },
  { name: "Ruinas mayas de Iximché", price: "Q50 por extranjero", what: "Sitio kaqchikel, a unos 90 min de Panajachel. Ocupa de 5 a 7 h en total.", when: "solo si cambian todo el domingo. Es más carretera: lo dejaríamos para otro viaje.", safe: "Salgan temprano y regresen con luz." }
];

/* Fiesta. Fuentes: Lonely Planet, Fodor's, SalsaVida (2026). Horarios cambian: confirmar. */
const PARTY = [
  { name: "Sócrates Disco / El Aleph / Chapiteau", town: "Panajachel", what: "Discotecas para bailar hasta tarde", cover: null, note: "La opción del plan: cerca de la casa y se vuelve caminando en grupo. Info de Fodor's, puede estar desactualizada: confirmen que sigan abiertas." },
  { name: "Bar Sublime", town: "San Pedro La Laguna", what: "DJ con bachata, salsa, reggaetón y house", cover: null, note: "No recomendado para este viaje: volver a Panajachel de noche es solo en lancha privada." },
  { name: "Calle Principal de bares", town: "San Pedro La Laguna", what: "Varios bares seguidos", cover: null, note: "No recomendado por la misma razón: lancha de noche." },
];

/* Precios útiles (por persona). Fuentes y fechas en note. */
const PRICES = [
  { what: "Lancha pública Panajachel → San Juan / San Marcos / Santa Cruz", price: "Q25", note: "Asociación de Lancheros San Juan. A turistas a veces cobran Q25–50: pregunten el precio antes de subir." },
  { what: "Lancha Panajachel → San Pedro o Santiago", price: "Q25–50", note: "Varía; confirmar con el lanchero. Solo efectivo." },
  { what: "Lancha privada (toda la lancha)", price: "Q100–250", note: "De noche puede pasar de Q700." },
  { what: "Tour amanecer Rostro Maya (Nariz del Indio) con guía", price: "Q100–200", note: "Con transporte, tour local (livinginguatemala, inicio de 2026). En páginas en línea: $35–88." },
  { what: "Pase de día La Casa del Mundo (Jaibalito)", price: "Q50", note: "Según una guía sin fecha; confirmar con el hotel." },
  { what: "Tour San Juan + Santiago (6 h, guía local)", price: "US$30", note: "Más entrada de Q15. Fuente: livinginguatemala.com, oct 2026." },
  { what: "Shuttle a Chichicastenango (ida y vuelta)", price: "US$30", note: "Solo días de mercado. Nosotros vamos en carro." },
  { what: "Entrada a Cerro Tzankujil (San Marcos)", price: "Q20–25", note: "Las fuentes no coinciden y no hay tarifa oficial en línea: confirmar en la entrada. Solo efectivo." },
  { what: "Taller de tejido en San Juan (cooperativa MayAchik')", price: "Q65", note: "1 hora. El recorrido de 20 min es gratis. Fuente: livinginguatemala.com, consultado dic 2026." },
  { what: "Entradas en los pueblos", price: null, note: "" }
];

/* Clima de enero (promedios históricos) */
const CLIMA = [
  { where: "Atitlán de día", temp: "~24 °C", note: "Sol fuerte por la altura. Casi nunca llueve en enero." },
  { where: "Atitlán de noche", temp: "~12 °C", note: "Las noches más frías pueden bajar a ~6 °C." },
  { where: "Chichicastenango", temp: "Más frío que el lago", note: "Está más alto: chumpa en la mañana." },
];

/* Vestuario */
const LOOKS = [
  { when: "Lancha y pueblos", what: "Tenis cómodos, lentes de sol, gorra, bloqueador y una chumpa liviana: en la lancha hace viento." },
  { when: "Noches en el lago", what: "Suéter o chumpa abrigada y pantalón largo. Hace frío de verdad." },
  { when: "Mercado de Chichi", what: "Capas (frío temprano, calor al mediodía), mochila al frente, nada de joyas." },
  { when: "Salir a bailar", what: "Casual arreglado y zapatos cómodos (calles empedradas). Chumpa para el regreso." },
  { when: "Rostro Maya (amanecer)", what: "Ropa de abrigo de verdad, linterna, zapatos para tierra." }
];

/* Seguridad. Fuente: livinginguatemala.com (dic 2026) con avisos de EE. UU., Reino Unido y Canadá. */
const SAFETY = [
  "Dormir las 3 noches en el mismo lugar, en Panajachel o cerca: menos maletas en el carro y menos carretera.",
  "Ciudad de Guatemala: solo el aeropuerto (zona 13). No paseen ni se detengan en otras zonas.",
  "Salir a bailar solo en Panajachel, cerca de la casa, y volver los seis juntos. Nada de lancha ni carretera de noche.",
  "Camioneta: nada a la vista dentro, y parquear en lugar cerrado o vigilado.",
  "Moverse en lancha entre pueblos y llegar a todo antes de que oscurezca.",
  "Nada de carretera de noche, salvo el último tramo del jueves: ese, directo al hospedaje y sin paradas. A Guatemala por Las Chinamas y al lago por la Panamericana (Sololá).",
  "En lancha: chaleco puesto todo el trayecto, cruzar temprano antes del viento xocomil y no subir a lanchas sobrecargadas.",
  "Senderos y volcanes solo con guía local con gafete. Ha habido asaltos en algunos senderos: al Rostro Maya vayan solo con tour que los recoja en la casa, nunca por su cuenta de noche.",
  "Saltos al lago (Casa del Mundo, Cerro Tzankujil): solo quien nade bien, sin alcohol, de a uno y con alguien mirando. El agua es fría y honda.",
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
  "Carro": ["Revisión de frenos y llantas", "Llanta de repuesto y gata", "Triángulos", "Cargador de carro"],
  "Otros": ["Cargador y batería portátil", "Linterna (Rostro Maya)", "Traje de baño y toalla (Casa del Mundo)", "Bolsa seca para el celular", "Botella de agua"]
};

/* Votaciones: ideas para que cada quien marque. id único. */
const VOTES = [
  { id: "jetski", t: "JetSki el domingo en la mañana, en lugar de San Marcos" },
  { id: "sanmarcos", t: "San Marcos La Laguna el domingo: desayuno y paseo sin prisa" },
  { id: "bailar-pana", t: "Salir a bailar el sábado en Panajachel" },
  { id: "sanjuan", t: "San Juan La Laguna el sábado, después del Rostro Maya" },
  { id: "chichi", t: "Cambiar el domingo por el mercado de Chichicastenango" },
  { id: "nariz", t: "Amanecer en el Rostro Maya el sábado (4 am, con tour que recoge en la casa)" },
  { id: "casa-mundo", t: "Casa del Mundo (Jaibalito) el domingo: nadar, tirarse al lago y almorzar" },
  { id: "kayak", t: "Kayak en el lago" },
  { id: "piscina", t: "Una tarde completa en la casa sin planes" }
];

/* Fuentes de la investigación */
const SOURCES = [
  ["livinginguatemala.com: qué hacer en Panajachel (21 dic 2026)", "https://livinginguatemala.com/es/panajachel/que-hacer/"],
  ["livinginguatemala.com: Reserva Natural Atitlán y tirolesas (3 dic 2026)", "https://livinginguatemala.com/es/actividades/reserva-natural-atitlan/"],
  ["livinginguatemala.com: parapente en Atitlán", "https://livinginguatemala.com/activities/lake-atitlan-paragliding/"],
  ["Wanderlog: restaurantes de Panajachel, platos y reseñas (sep 2026)", "https://wanderlog.com/list/geoCategory/205355/"],
  ["Fodor's: Sunset Café", "https://www.fodors.com/world/mexico-and-central-america/guatemala/the-highlands/things-to-do/nightlife/reviews/sunset-cafe-158192"],
  ["OpenTable: restaurante del Hotel Atitlán", "https://www.opentable.com/r/restaurante-hotel-atitlan-panajachel"],
  ["livinginguatemala.com: restaurantes, lanchas, seguridad y transporte (2026)", "https://livinginguatemala.com/es/panajachel/restaurantes/"],
  ["livinginguatemala.com: rutas de lancha", "https://livinginguatemala.com/es/transporte/rutas-lancha-atitlan/"],
  ["livinginguatemala.com: ¿Es seguro el lago Atitlán?", "https://livinginguatemala.com/guides/is-lake-atitlan-safe/"],
  ["elsalvador.com: prechequeo migratorio terrestre", "https://www.elsalvador.com/turismo/rutas-y-aventuras/como-hacer-prechequeo-migratorio-terrestre-en-linea/1275336/2026/"],
  ["Lonely Planet: vida nocturna en el lago Atitlán", "https://www.lonelyplanet.com/guatemala/the-highlands-lago-de-atitlan/nightlife"],
  ["Fodor's: bares en Panajachel", "https://www.fodors.com/world/mexico-and-central-america/guatemala/the-highlands/places/panajachel/things-to-do/nightlife"],
  ["Selina Atitlán: alquiler de JetSki por hora", "https://selinaatitlan.rezdy.com/545274/jet-skis"],
  ["livinginguatemala.com: Nariz del Indio / Rostro Maya (actualizado nov 2026)", "https://livinginguatemala.com/hiking/indian-nose/"],
  ["Expedia: tour de amanecer al Rostro Maya (precios de referencia)", "https://www.expedia.com/things-to-do/rostro-maya-sunrise-experience.a52260045.activity-details"],
  ["Thatch: La Casa del Mundo, pase de día (sin fecha)", "https://thatch.co/places/36002/la-casa-del-mundo"],
  ["Audley Travel: La Casa del Mundo, a 20 min en lancha de Panajachel", "https://www.audleytravel.com/us/guatemala/accommodation/casa-del-mundo"],
  ["livinginguatemala.com: Cerro Tzankujil, San Marcos", "https://livinginguatemala.com/activities/cerro-tzankujil-san-marcos/"],
  ["livinginguatemala.com: lancha de Panajachel a San Marcos", "https://livinginguatemala.com/transport/panajachel-to-san-marcos/"],
  ["livinginguatemala.com: tejidos en San Juan La Laguna", "https://livinginguatemala.com/activities/san-juan-la-laguna-textile-tour/"],
  ["Indie Traveller: qué hacer en cada pueblo del lago", "https://www.indietraveller.co/lake-atitlan-travel-guide/"],
  ["La Hora: de Ciudad de Guatemala a la frontera San Cristóbal (~170 km, ~4.5 h; viaje de oct 2024)", "https://lahora.gt/?p=754090"],
  ["OSRM / OpenStreetMap: distancias y tiempos en carro sin tráfico (23 dic 2026)", "https://project-osrm.org/"],
  ["livinginguatemala.com: fronteras con El Salvador (dic 2026)", "https://livinginguatemala.com/transport/el-salvador-border-crossings"],
  ["livinginguatemala.com: frontera Valle Nuevo–Las Chinamas (dic 2026)", "https://livinginguatemala.com/transport/valle-nuevo-border-crossing-el-salvador"],
  ["livinginguatemala.com: permiso para carros extranjeros (dic 2026)", "https://livinginguatemala.com/es/tramites/calcomania-vehiculo-extranjero/"],
  ["Metroredes: ampliación de la CA-8 El Molino–Valle Nuevo (oct 2026)", "https://metroredes.com/2026/10/08/mas-de-408-mil-personas-se-beneficiaran-con-el-proyecto-vial-el-molino-oratorio-valle-nuevo/"],
  ["La Hora: bloqueo en Los Encuentros (10 dic 2026)", "https://lahora.gt/nacionales/hbeteta/2026/12/10/vecinos-bloquean-ruta-interamericana-en-los-encuentros-por-danos-tras-incendio-de-pipa-now/"],
  ["elsalvador.com: obras en Los Chorros (dic 2026)", "https://www.elsalvador.com/?p=1307105"],
  ["livinginguatemala.com: shuttles entre el aeropuerto y el lago (sep 2026)", "https://livinginguatemala.com/transport/guatemala-airport-to-lake-atitlan/"],
  ["Atitlán Vida: mercados y supermercados del lago", "https://atitlanvida.com/eat/markets-groceries/"],
  ["Pana tu Destino: supermercados y abarroterías", "https://panatudestino.com/index.php/super-mercados-y-abarroterias/"],
  ["SheRoamsSolo: seguridad en Panajachel", "https://www.sheroamssolo.com/safety/guatemala/panajachel"],
  ["ASISTUR 1500", "https://livinginguatemala.com/guides/asistur-1500-tourist-assistance-guatemala/"],
  ["Airbnb: casas de 3+ habitaciones con piscina en el lago (15–18 ene)", "https://www.airbnb.com/s/Lago-de-Atitlan--Guatemala/homes?min_bedrooms=3"],
  ["Hoteles en Panajachel con piscina (Booking)", "https://www.booking.com/pool/city/gt/panajachel-gt.html"]
];
