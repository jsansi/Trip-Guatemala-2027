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
  { t: "Lunes 18: salen del lago a las 9 am, dejan a Ariel a las 2 pm y llegan a Santa Tecla cerca de las 8 pm. Jenny y Milton siguen a Chalatenango esa noche", done: true, sec: "grupo" },
  { t: "Camioneta de Walter: Kia Sorento 2016", done: true, sec: "grupo" },
  { t: "Kia Sorento con 3 filas: caben los 6", done: true, sec: "grupo" },
  { t: "Manejan Angel y Jaime, turnándose. Los dos llevan licencia vigente", done: true, sec: "frontera" },
  { t: "Carta poder notariada de Walter para sacar la camioneta del país, que mencione a Angel y a Jaime: en trámite. Llevar el original en la frontera", done: false, sec: "frontera" },
  { t: "Jueves 14: Jenny y Milton salen de Chalatenango a las 12:00 del mediodía; a las 2:00 pm salen los cinco de Santa Tecla", done: true, sec: "grupo" },
  { t: "Ruta: Santa Tecla → Las Chinamas–Valle Nuevo → Ciudad de Guatemala, ida y regreso. Plan B: San Cristóbal", done: true, sec: "frontera" },
  { t: "Hospedaje del jueves 14: reservado Apartamento Luna, cerca del aeropuerto, para los 6", done: true, sec: "hospedaje" },
  { t: "Preguntar a la anfitriona de Luna si Ariel puede registrarse en recepción el viernes 15, entre 6:30 y 7 am", done: false, sec: "planes" },
  { t: "Guardar las claves de entrada y el wifi: Airbnb las muestra 48 horas antes (Luna, el 12 de enero; casa del lago, el 13)", done: false, sec: "planes" },
  { t: "Hospedaje del lago, 15 al 18: reservada y pagada la casa a una cuadra de la Calle Santander, en Panajachel ($773.50). Cada quien ya puso su parte", done: true, sec: "hospedaje" },
  { t: "Reservar almuerzo para seis en La Casa del Mundo, sábado 16. Pregunten desde qué hora sirven y si aceptan tarjeta", done: false, sec: "planes" },
  { t: "Reservar el tour al Rostro Maya del domingo 17, que recoja en Panajachel y los deje en San Juan", done: false, sec: "planes" },
  { t: "12 o 13 de enero: revisar otra vez la alerta de seguridad, si prorrogaron el estado de sitio, las obras y el pronóstico", done: false, sec: "planes" },
  { t: "Noche de fiesta: viernes 15 en Panajachel", done: true, sec: "grupo" },
  { t: "Antigua: no van. Del aeropuerto, directo al lago", done: true, sec: "grupo" },
  { t: "Grupo final: Jaime, Ariel, Angel, Nicole, Jenny y Milton", done: true, sec: "grupo" }
];

/* Tipos de gasto (para ver en qué se va el dinero) */
const EXPENSE_CATS = ["Hospedaje", "Gasolina", "Comida", "Lanchas", "Tours y entradas", "Fiesta", "Frontera y peajes", "Otros"];

/* Hospedaje: lo que buscamos y opciones.
   chosen = elegido por el grupo: la página muestra solo ese y oculta las demás opciones de su parada (quedan aquí por si algo falla).
   booked = ya reservado. guide = indicaciones de llegada y reglas [título, texto], sacadas de la reserva el 29 dic 2026.
   La página es pública: nunca pongas aquí dirección, número de apartamento o parqueo, claves ni códigos (van en privado/reservas.md).
   stay = "jue" (jueves 14, 1 noche cerca de La Aurora) o "lago" (15–18 ene, 3 noches).
   io = horas de entrada (in) y salida (out) del anuncio, vistas el 27 dic 2026.
   air = tiempo en carro hasta la terminal de La Aurora, sin tráfico (OSRM con la ubicación aproximada del anuncio, 23 dic 2026).
   total = precio total que mostraba el sitio el 27 dic 2026 para nuestras fechas. per = total ÷ 3 cuartos. */
const LODGING = {
  status: "Los dos lugares están reservados. La dirección exacta y las claves de entrada están en la app de Airbnb, en Viajes.",
  checked: "Indicaciones sacadas de las reservas en Airbnb el 29 dic 2026. Los precios son lo que se pagó.",
  stays: {
    jue: { tab: "Jueves 14", place: "Aeropuerto", title: "Una noche cerca del aeropuerto", sub: "Del jueves 14 al viernes 15, 5 personas. Jaime recoge a Ariel a las 5:50 am y vuelven a descansar hasta el check-out. La reserva es para 6, así que Ariel está incluida. El tiempo al aeropuerto es en carro y sin tráfico, con la ubicación aproximada del anuncio." },
    lago: { tab: "15 al 18", place: "Lago", title: "Tres noches en el lago", sub: "Del viernes 15 al lunes 18, los 6." }
  },
  wants: [
    "Lago: mínimo 3 habitaciones, cada una con cama queen o king (una por pareja). Las «matrimoniales» de Airbnb son más pequeñas que una queen: no cuentan.",
    "Lago: un solo lugar para las 3 noches. Solo en Panajachel: de ahí salen las lanchas y ahí es la noche de fiesta.",
    "Que se llegue en carro hasta la puerta, con parqueo privado para la Kia.",
    "Seguro: portón o cámaras, parqueo cerrado para la camioneta y cerca del centro, para no andar de noche por calles solas.",
    "Piscina o jacuzzi si se puede. Con piscina y las camas correctas: Perla Maya (hotel) y Oasis frente al lago, la más cara.",
    "Jueves: nada caro, es solo una parada. Cerca del aeropuerto (Ariel aterriza a las 5:50 am), con parqueo y entrada fácil de noche.",
    "Cancelación gratuita, por si cambia algo."
  ],
  options: [
    { id: "zona-12", io: { in: "3 a 10 pm", out: "12 pm" }, stay: "jue", air: { min: 11, km: 6.3 }, name: "Apartamento acogedor en zona 12", town: "Ciudad de Guatemala · zona 12", site: "Airbnb",
      total: 56, per: 19, avail: "si", rating: "4.97 · 346 reseñas",
      url: "https://www.airbnb.com/rooms/50655286",
      pros: ["La más barata y con muchas reseñas muy buenas.", "3 cuartos: king, matrimonial y uno con 2 individuales.", "Parqueo techado gratis.", "El personal del edificio entrega el apartamento: no dependen del anfitrión.", "Cancelación gratis antes del 13 ene. Superanfitrión."],
      cons: ["Máximo 5 personas: con Ariel el viernes serían 6. Pregunten antes si la aceptan.", "Una de las parejas duerme en cama matrimonial, más pequeña que una queen."] },
    { id: "luna", chosen: true, booked: true, io: { in: "desde las 3 pm", out: "11 am" }, stay: "jue", air: { min: 5, km: 2.5 }, name: "Apartamento Luna", town: "Ciudad de Guatemala · zona 13, cerca del aeropuerto", site: "Airbnb",
      guide: [
        ["Al llegar:", "parqueen un momento frente a la entrada del edificio. Todos bajan y se identifican en recepción: lleven DUI o pasaporte a la mano."],
        ["Parqueo:", "cuando recepción apruebe el ingreso, bajen al sótano. Hay 2 espacios asignados y se parquea de reversa. Los números están en la reserva."],
        ["Entrada:", "cerradura inteligente. La clave y el wifi aparecen en Airbnb 48 horas antes, el 12 de enero."],
        ["Reglas:", "no se permite alcohol, visitas, fiestas, fumar ni usar el gimnasio. Silencio de 10 pm a 7 am."],
        ["Salida:", "antes de las 11 am, con el apartamento vacío. Después cobran una tarifa extra de limpieza."]
      ],
      total: 71.81, per: 23.94, avail: "si", rating: "4.89 · 134 reseñas",
      url: "https://www.airbnb.com/rooms/1529058886521605891",
      pros: ["Cama grande en los 3 cuartos: queen, queen y king. 2 baños.", "Llegada autónoma con cerradura inteligente: sirve si llegan de noche.", "Hasta 6 huéspedes: cabe Ariel el viernes.", "Parqueo gratis, elevador y cámaras exteriores.", "Superanfitrión; cancelación gratis antes del 9 ene."],
      cons: ["Después del 9 de enero ya no devuelven el dinero.", "No se permite alcohol."] },
    { id: "booking-aurora", io: { in: "3 a 7 pm", out: "11 am" }, stay: "jue", air: { min: 4, km: 1.5 }, name: "Apartamento Aeropuerto La Aurora", town: "Ciudad de Guatemala · zona 13", site: "Booking",
      total: 79, per: 40, avail: "si", rating: "9.2 en Booking · 95 reseñas",
      url: "https://www.booking.com/hotel/gt/apartamento-aeropuerto-la-aurora-guatemala.es.html",
      pros: ["El más cerca del aeropuerto.", "4 camas queen y un sofá cama, 2 baños.", "Parqueo privado gratis.", "Se paga al llegar; cancelación gratis antes del 13 ene.", "El precio ya incluye impuestos ($65 + $14)."],
      cons: ["Reciben solo hasta las 7 pm y ustedes llegan entre 7 y 8: no reserven sin que confirmen que los esperan.", "Solo 2 cuartos: alguien comparte cuarto o usa el sofá cama."] },
    { id: "confort-z13", io: { in: "desde las 3 pm", out: "11 am" }, stay: "jue", air: { min: 5, km: 2.4 }, name: "Apartamento a 5 min del aeropuerto", town: "Ciudad de Guatemala", site: "Airbnb",
      total: 80, per: 27, avail: "si", rating: "4.98 · 209 reseñas",
      url: "https://www.airbnb.com/rooms/1498256991580791363",
      pros: ["Muy cerca del aeropuerto y con reseñas casi perfectas.", "3 cuartos: queen, matrimonial y matrimonial. También sofá cama.", "2 parqueos en el sótano del edificio y cámaras exteriores.", "Cancelación gratis antes del 13 ene. Superanfitrión."],
      cons: ["Dos camas son matrimoniales, más pequeñas que una queen.", "El edificio pide datos de los huéspedes antes de llegar."] },
    { id: "pamplona-z13", io: { in: "3 pm a 12 am", out: "11 am" }, stay: "jue", air: { min: 5, km: 2.3 }, name: "Apartamento en Torre Pamplona", town: "Ciudad de Guatemala · zona 13", site: "Airbnb",
      total: 82, per: 27, avail: "si", rating: "4.93 · 175 reseñas",
      url: "https://www.airbnb.com/rooms/1521236537003235060",
      pros: ["En la misma zona del aeropuerto.", "3 cuartos, 3 camas y 2 baños.", "2 parqueos privados y cámaras exteriores.", "Llegada autónoma: sirve si llegan de noche.", "Superanfitrión."],
      cons: ["Tamaño de las camas: Dato no disponible. Pregunten antes de reservar.", "Cancelación gratis solo antes del 9 ene."] },
    { id: "obelisco", io: { in: "desde las 3 pm", out: "11 am" }, stay: "jue", air: { min: 8, km: 4.5 }, name: "Apartamento cerca del Obelisco", town: "Ciudad de Guatemala · cerca del Obelisco", site: "Airbnb",
      total: 89, per: 30, avail: "si", rating: "4.86 · 587 reseñas",
      url: "https://www.airbnb.com/rooms/52238812",
      pros: ["El que tiene más reseñas: muchos lo usan para ir al aeropuerto.", "3 cuartos: king, matrimonial y matrimonial. 2 baños.", "2 parqueos gratis en el edificio.", "Llegada autónoma con teclado: sirve si llegan de noche.", "Cancelación gratis antes del 13 ene. Superanfitrión."],
      cons: ["Dos camas son matrimoniales, más pequeñas que una queen."] },
    { id: "aero-z14", io: { in: "desde las 3 pm", out: "11 am" }, stay: "jue", air: { min: 9, km: 5.9 }, name: "Apartamento amplio cerca del aeropuerto", town: "Ciudad de Guatemala · zona 14", site: "Airbnb",
      total: 96, per: 32, avail: "si", rating: "4.74 · 97 reseñas",
      url: "https://www.airbnb.com/rooms/1535926065949596380",
      pros: ["3 cuartos con cama queen.", "Zona 14, cerca del aeropuerto.", "Parqueo en el edificio.", "Llegada autónoma; cancelación gratuita."],
      cons: ["Calificación un poco más baja que las otras."] },
    { id: "terraza-imperial", io: { in: "3 a 10 pm", out: "1 pm" }, stay: "jue", air: { min: 8, km: 4.5 }, name: "Suites Terraza Imperial (hotel)", town: "Ciudad de Guatemala", site: "Booking",
      total: 251, per: 84, avail: "si", rating: "9.0 en Booking",
      url: "https://www.booking.com/hotel/gt/suites-terraza-imperial.es.html",
      pros: ["Hotel: 3 habitaciones, cada una con cama extragrande.", "Parqueo privado gratis.", "Cancelación gratis antes del 9 ene.", "El precio ya incluye impuestos ($206 + $45)."],
      cons: ["Más del doble que los apartamentos.", "Sin desayuno."] },
    { id: "chalet-adobes", stay: "lago", name: "Chalet Adobes", town: "Panajachel · a 125 m del lago, según el anuncio", site: "Airbnb",
      total: 588, per: 196, avail: "si", rating: "Nuevo · 1 reseña",
      url: "https://www.airbnb.com/rooms/1846753959320893634",
      pros: ["Económico: unos $196 por pareja.", "Dos casitas privadas con jardín, fogata, chimenea y cocina cada una.", "Parqueo para 3 carros.", "Entrada desde las 3 pm."],
      cons: ["No cumple las camas: una king, dos individuales y dos colchones inflables. Una pareja dormiría en inflable.", "Anuncio nuevo, con una sola reseña.", "Sin piscina, jacuzzi ni cámaras.", "Wifi: el texto dice que sí y la lista de servicios que no. Pregunten.", "Hora de salida: Dato no disponible.", "Cancelación gratis solo 24 h; antes del 8 ene, reembolso parcial."] },
    { id: "posada-volcanes", io: { in: "2 a 11:30 pm", out: "1 pm" }, stay: "lago", name: "Posada de los Volcanes (hotel)", town: "Panajachel · a 1.1 km del centro", site: "Booking",
      total: 613, per: 204, avail: "si", rating: "8.7 en Booking · 167 reseñas",
      url: "https://www.booking.com/hotel/gt/posada-de-los-volcanes.es.html",
      pros: ["La más barata que cumple las camas: 3 habitaciones con cama queen y baño privado.", "Parqueo gratis.", "Desayuno por $5.", "El precio ya incluye impuestos ($502 + $111)."],
      cons: ["Esa tarifa no es reembolsable: si cambia algo, se pierde el dinero.", "Sin piscina, cocina ni sala propia: es hotel."] },
    { id: "chalet-sonares", io: { in: "desde las 3 pm", out: "12 pm" }, stay: "lago", name: "Chalet Soñares", town: "Panajachel · a 100 m del lago, según el anuncio", site: "Airbnb",
      total: 667, per: 222, avail: "si", rating: "5.0 · 6 reseñas",
      url: "https://www.airbnb.com/rooms/1787876504272613923",
      pros: ["Dentro del presupuesto: unos $222 por pareja.", "4 cuartos: dos con cama queen, uno con litera y una cabañita aparte con cama matrimonial y baño propio.", "Jardín, fogata, parrilla y chimenea.", "Parqueo para 3 carros.", "Wifi rápido."],
      cons: ["Cumple las camas a medias: solo dos parejas tienen queen. La tercera usa la matrimonial de la cabañita.", "El jacuzzi es para 2 personas y se cobra aparte.", "Sin piscina ni cámaras. No permiten fiestas.", "Pocas reseñas.", "Cancelación gratis solo 24 h; antes del 8 ene, reembolso parcial."] },
    { id: "casa-santander", chosen: true, booked: true, io: { in: "desde las 3 pm", out: "11 am" }, stay: "lago", name: "Casa a una cuadra de la Calle Santander", town: "Panajachel · a 5 min a pie del lago", site: "Airbnb",
      guide: [
        ["Al llegar:", "la dirección y el link de Waze están en la reserva. Ábranlos antes de salir de la capital. Parqueo gratis adentro."],
        ["Entrada:", "cerradura inteligente. La clave y el wifi aparecen en Airbnb 48 horas antes, el 13 de enero."],
        ["Si llegan antes:", "pueden entrar desde la 1 pm por Q250 extra. Hay que pedirlo antes."],
        ["En la casa:", "el minibar se cobra al salir. Cierren con llave: cada juego perdido cuesta Q100."],
        ["Salida:", "antes de las 11 am. Ustedes salen a las 9. Hasta la 1 pm cuesta Q250 extra."]
      ],
      total: 773.5, per: 257.83, avail: "si", rating: "4.68 · 336 reseñas",
      url: "https://www.airbnb.com/rooms/504208747559095364",
      pros: ["A una cuadra de la Calle Santander: se camina a todo.", "3 cuartos: queen, queen y king con una individual. 2.5 baños.", "Parqueo gratis dentro de la propiedad.", "Llegada autónoma con cerradura inteligente.", "Azotea con mesa y parrilla de gas, cocina y wifi."],
      cons: ["Cancelación gratis solo las primeras 24 h; antes del 8 ene, reembolso parcial.", "Sin piscina ni jacuzzi. Hay escaleras.", "Es casa adosada y está en zona movida: puede haber ruido."] },
    { id: "perla-maya", io: { in: "desde las 3 pm", out: "11 am" }, stay: "lago", name: "Perla Maya Hotel (con piscina)", town: "Panajachel · a 1.1 km del centro", site: "Booking",
      total: 804, per: 268, avail: "si", rating: "8.0 en Booking · 392 reseñas",
      url: "https://www.booking.com/hotel/gt/perla-maya-panajachel.es.html",
      pros: ["Piscina y dentro del presupuesto.", "3 habitaciones, cada una con cama queen (una tiene además una individual).", "Desayuno incluido.", "Parqueo privado gratis.", "Cancelación gratis antes del 12 ene.", "El precio ya incluye impuestos ($659 + $145)."],
      cons: ["Es hotel: sin cocina ni sala propia para estar los seis.", "Calificación más baja que las casas."] },
    { id: "villa-serena-4", io: { in: "desde las 3 pm", out: "11 am" }, stay: "lago", name: "Villa Serena 4", town: "Panajachel · a 5 min a pie del lago", site: "Airbnb",
      total: 893, per: 298, avail: "si", rating: "4.89 · 143 reseñas",
      url: "https://www.airbnb.com/rooms/1017883343358089569",
      pros: ["Cumple las camas: king, queen y un cuarto con 2 queen.", "Parqueo dentro de la propiedad y cámaras exteriores.", "Jardín y barbacoa.", "Dentro del presupuesto."],
      cons: ["Sin piscina. Jacuzzi inflable por $50 extra, si está disponible: preguntar antes.", "Cancelación gratis solo 24 h; antes del 8 ene, reembolso parcial."] },
    { id: "villas-coco-1", io: { in: "3 a 7 pm", out: "12 pm" }, stay: "lago", name: "Villas de Coco, opción 1 (con piscina)", town: "Panajachel · a 10 min a pie del lago", site: "Airbnb",
      total: 996, per: 332, avail: "si", rating: "4.9 · 41 reseñas",
      url: "https://www.airbnb.com/rooms/40204695",
      pros: ["Piscina y jacuzzi, compartidos con las otras villas (de 9 am a 10 pm).", "Cancelación gratis antes del 14 de enero.", "3 cuartos: uno con cama queen, uno con dos matrimoniales y uno con una matrimonial.", "Parqueo para un carro por villa y cámaras exteriores.", "Aire acondicionado, cocina y sala. Superanfitriona."],
      cons: ["Cumple las camas a medias: solo un cuarto tiene queen; los otros, matrimoniales.", "No se puede entrar ni salir después de la 1 am: el viernes tendrían que volver de bailar antes.", "Unos $32 por pareja arriba del presupuesto.", "Ambiente familiar: sin fiestas, visitas ni exceso de alcohol. Se firma un reglamento.", "Avisan que en Panajachel se va la luz a menudo.", "No incluye limpieza."] },
    { id: "villas-coco-2", io: { in: "3 a 7 pm", out: "12 pm" }, stay: "lago", name: "Villas de Coco, opción 2 (con piscina)", town: "Panajachel · a 10 min a pie del lago", site: "Airbnb",
      total: 996, per: 332, avail: "si", rating: "4.88 · 95 reseñas",
      url: "https://www.airbnb.com/rooms/22106157",
      pros: ["Piscina y jacuzzi, compartidos con las otras villas (de 9 am a 10 pm).", "Cancelación gratis antes del 14 de enero.", "3 cuartos: dos con una cama matrimonial y uno con dos.", "Parqueo para un carro por villa y cámaras exteriores.", "Aire acondicionado, cocina y sala. Superanfitriona."],
      cons: ["No cumple las camas: todas son matrimoniales, más pequeñas que una queen.", "No se puede entrar ni salir después de la 1 am: el viernes tendrían que volver de bailar antes.", "Unos $32 por pareja arriba del presupuesto.", "Ambiente familiar: sin fiestas, visitas ni exceso de alcohol. Se firma un reglamento.", "Avisan que en Panajachel se va la luz a menudo.", "No incluye limpieza."] },
    { id: "oasis-pana", io: { in: "3 a 9 pm", out: "11 am" }, stay: "lago", name: "Oasis frente al lago (con piscina)", town: "Panajachel · frente al lago", site: "Airbnb",
      total: 1340, per: 447, avail: "si", rating: "4.88 · 126 reseñas",
      url: "https://www.airbnb.com/rooms/31878193",
      pros: ["Piscina privada al aire libre (con horario).", "Cumple las camas: 3 cuartos con cama queen (más una individual cada uno) y un cuarto extra con 2 individuales.", "Parqueo gratis dentro de la propiedad.", "En Panajachel, cerca de las lanchas."],
      cons: ["Unos $147 por pareja arriba del presupuesto.", "La piscina tiene horario: preguntar cuál.", "Cancelación gratis solo 24 h; antes del 8 ene, reembolso parcial."] },
    { id: "casa-hormiga", io: { in: "3 a 11:30 pm", out: "11 am a 12 pm" }, stay: "lago", name: "Casa Hormiga (apartamento)", town: "Panajachel · a 9 min a pie de la Calle Santander", site: "Booking",
      total: 470, per: 157, avail: "si", rating: "Sin reseñas todavía",
      url: "https://www.booking.com/hotel/gt/casa-hormiga.es.html",
      pros: ["La más barata del lago y en Panajachel: a 9 min a pie de Calle Santander y 15 min del muelle.", "Parqueo privado, terraza y vista al lago.", "Cancelación gratis antes del 14 de enero y se paga allá: nada por adelantado."],
      cons: ["No cumple las camas: 2 cuartos con camas dobles (una y dos) y un sofá cama, no queen. 74 m².", "El precio no incluye 12% de IVA: unos $526 en total. Solo efectivo, más depósito de Q250 en efectivo que devuelven al salir.", "Sin reseñas: es nuevo en Booking.", "Sin fiestas y silencio de 10 pm a 6 am."] }
  ],
  note: "Revisadas el 23 dic 2026 y descartadas por las camas: Casita Blanca ($443), Casa Valentín ($737) y Hotel Jotam ($885, con piscina; una de sus habitaciones trae matrimoniales). Descartadas por las camas (tienen cuartos sin queen): Casa en Panajachel y Pinar de Juanes. Sin lugar para el 15 al 18, revisadas el 27 dic 2026: Villa Serena 2 y Villa Arco Iris. Casa Valentina (Calle Santander, 6 cuartos, $823) no publica el tamaño de sus camas: habría que preguntar. Con piscina, Casa Monarca cumple las camas pero cuesta $1,915 (unos $638 por pareja). Las opciones de otros pueblos se quitaron: solo buscamos en Panajachel. Villa Serena 1 también salió, porque Airbnb la ubica en Santa Catarina Palopó."
};

/* Itinerario. Cada día: eventos con hora, texto, nota y tags.
   places = paradas en orden (se dibuja la ruta de lancha). road = tramo en carro hacia/desde el norte.
   ask = pregunta sugerida para la IA ese día.
   ojo = robos y estafas de ese día. obras = trabajos, tráfico y rutas alternas. eat = resumen de comidas. alt = plan alterno.
   tag "res" = hay que reservar · "warn" = ojo · "tbd" = por confirmar */
const DAYS = [
  /* ev: [hora, actividad, nota, etiquetas, consejo de seguridad] */
  {
    date: "2027-01-14", dow: "Jue", title: "Salida a Guatemala",
    places: [],
    ask: "¿Cómo está hoy el paso por Las Chinamas–Valle Nuevo?",
    ojo: [
      "Capital: el 5 de diciembre la Embajada de EE. UU. alertó de posibles ataques de la MS-13 en bares y discotecas de las zonas 4, 9, 10 y 16. No sabemos si sigue vigente: esa noche no salgan.",
      "Papeles: descarguen la reserva del hospedaje con la dirección, porque la pueden pedir en la frontera. Y la autorización del dueño del carro, en original.",
      "Frontera: no cambien dinero ni entreguen papeles a gente en la calle. Solo ventanillas oficiales.",
      "Policías falsos: si los paran y algo no cuadra, pidan ir a la estación más cercana. No los sigan a una calle apartada.",
      "Carretera (Reino Unido, 18 dic): ha habido asaltos armados en casi todas las rutas turísticas. Aconseja vías principales, no viajar de noche cerca de fronteras y no resistirse. Si Jenny y Milton llegan a la 1:30, salgan de una vez, sin esperar a las 2.",
      "Estado de sitio en Escuintla, Zacapa, Izabal y dos municipios del departamento de San Marcos (Ixchiguán y Tajumulco): 30 días desde el 14 de diciembre. La ruta no pasa por ahí: si Waze los manda por Escuintla, no la tomen. San Marcos La Laguna, en el lago, es otro lugar.",
      "Ladrones en moto: asaltan a conductores en semáforos y en colas de tráfico de la capital; el 1 de diciembre hubo un caso a plena luz del día. Vidrios arriba y celulares abajo, también el de Waze al parar.",
      "Salidas en la capital: una turista salvadoreña contó en diciembre que le robaron en la zona 1 mientras esperaba un Uber en la calle. Si piden uno, espérenlo adentro.",
      "Gasolineras y cajeros: son puntos de robo. Carguen gasolina en Santa Tecla y saquen dinero solo dentro de un banco."
    ],
    obras: [
      "Los Chorros (salida de Santa Tecla): obras hasta 2028. Los cierres totales de 2026 se avisaron con pocos días. Alternas oficiales: Comasagua–Jayaque, o Quezaltepeque–Opico.",
      "CA-8, entre la frontera y El Molino: trabajos en Jalpatagua y Oratorio. Horarios de paso: Dato no disponible. Alterna: frontera San Cristóbal, más larga.",
      "Hoyos cerca del km 50 de la ruta a El Salvador: los mostró un motociclista en TikTok el 25 de octubre. Ahí bajen la velocidad; a esa altura ya irían de noche.",
      "Entrada a la capital: se forma cola en Carretera a El Salvador, más o menos del km 22 al 7. De 4 a 8 pm a veces ponen un carril reversible hacia afuera en el km 12.",
      "Tráfico: en diciembre de 2026 una salvadoreña contó en TikTok que tardó unas 4 h de la frontera a Antigua. Si les pasa igual, llegarían después de las 8 pm. La entrada es con cerradura inteligente, pero hay que pasar por recepción: avisen a la anfitriona.",
      "El 15 de enero es la fiesta del Cristo Negro de Esquipulas: puede haber más gente en las fronteras el jueves."
    ],
    eat: "Almuercen antes de salir. En la noche, cenen en el hospedaje: lleven algo o pidan a domicilio.",
    ev: [
      ["12:00 pm", "Jenny y Milton salen de Chalatenango", "90 km hasta Santa Tecla, cerca de 1 h y media sin tráfico. Llegan entre 1:30 y 2:00 pm.", [], "Avisen en el grupo al salir y al llegar. Vayan ya almorzados y con las maletas listas para pasarlas a la Kia."],
      ["2:00 pm", "Salida de Santa Tecla en la Kia Sorento de Walter", "Van Jaime, Angel, Nicole, Jenny y Milton. Manejan Angel y Jaime, turnándose. Hasta la frontera son 106 km, cerca de 1 h 40 sin tráfico, por Ahuachapán. En la salida de Santa Tecla hay obras en Los Chorros: revisen esa semana si hay cierre.", ["warn"], "Tengan la camioneta cargada, con gasolina y revisada (llantas, frenos, luces y refacción) antes de que lleguen Jenny y Milton. Cada minuto cuenta para manejar menos de noche."],
      ["~4:00 pm", "Frontera Las Chinamas–Valle Nuevo (CA-8)", "Lleven DUI, pasaportes, licencias de Angel y Jaime, tarjeta de circulación original y la carta poder notariada de Walter. Tiempo en la fila: Dato no disponible. Ver Antes › Papeles, frontera y carretera.", ["warn"], "Todos los documentos en una carpeta con el que maneja. Cambien dinero en bancos o casas de cambio, no con cambistas en la calle."],
      ["~4:30 pm", "De la frontera a Ciudad de Guatemala", "121 km, unas 2 h y media sin tráfico: Valle Nuevo → Jalpatagua → Barberena → la ciudad. Oscurece cerca de las 6 pm: la segunda mitad será de noche. La CA-8 está en ampliación entre El Molino y la frontera (último reporte: octubre de 2026), así que puede tardar más.", ["warn"], "Sigan directo por la carretera principal, con seguros puestos y Waze abierto. Paren solo en gasolineras grandes e iluminadas. No se detengan si alguien les hace señas. Compartan la ubicación en vivo con un familiar."],
      ["7:00–8:00 pm", "Llegar a Apartamento Luna, cerca de La Aurora", "Parqueen un momento frente a la entrada: los cinco bajan y se identifican en recepción. Después bajan la Kia al sótano, de reversa en el espacio asignado. No se permite alcohol y hay silencio desde las 10 pm. La hora es un estimado: depende de la fila en la frontera, las obras y el tráfico al entrar a la ciudad.", ["warn"], "Directo al hospedaje, sin paradas en la ciudad. Antes de cruzar la frontera, guarden la dirección, la clave de entrada y los DUI donde los encuentren rápido."]
    ]
  },
  {
    date: "2027-01-15", dow: "Vie", title: "Recoger a Ariel, lago y fiesta",
    places: ["panajachel"],
    road: { label: "Desde Sololá · CA-1", dir: "in" },
    ask: "¿Dónde desayunamos de camino del aeropuerto La Aurora a Panajachel?",
    ojo: [
      "Aeropuerto: no acepten ayuda con maletas ni taxis de la calle. Hay reportes de secuestros exprés que empiezan en un taxi parado en la calle. Ariel sale solo con Jaime, aunque alguien sepa su nombre.",
      "Carretera: no tomen Godínez–Patzún ni Cocales–San Lucas Tolimán, aunque Waze las sugiera. Son las que tienen más avisos de asaltos.",
      "Panamericana (CA-1 Occidente): fue la ruta con más accidentes de 2026, con 510 hasta el 13 de diciembre. El 26 hubo un choque de varios vehículos en el km 103, en Tecpán. Sin prisa y sin rebasar en curva.",
      "Calle Santander de noche y el muelle: carteristas. Celular y billetera adelante.",
      "Panajachel: el 12 de noviembre robaron en un negocio. Sin denuncia formal, la policía no pudo detener a nadie. Si les pasa algo, denuncien con la policía de turismo (DISETUR).",
      "Tuk-tuk: a un turista le pidieron Q125 de Panajachel a Santa Catarina Palopó (TikTok, 12 dic). Acuerden el precio total antes de subir.",
      "Restaurantes para turistas: desconfíen si los jalan desde la acera, el menú está en dólares o cobran recargo por tarjeta.",
      "Fiesta: no dejen bebidas solas ni acepten invitaciones a fiestas privadas de desconocidos. Si ven una pelea o algo raro, salgan los seis juntos."
    ],
    obras: [
      "Libramiento de Chimaltenango (km 61): reparaciones desde el 9 de diciembre y un derrumbe el 15 que tapó un carril. No encontramos fecha de fin. Si hay cola, la alterna es cruzar Chimaltenango por el centro, que también se llena. Hora pico: 7 a 9 am.",
      "Los Encuentros (km 125–129): hubo bloqueos el 31 de agosto y el 10 de diciembre. No hay alterna segura: si está cerrado, esperen en un restaurante de Tecpán.",
      "Antes de salir, revisen @ProvialOficial en X o llamen a Provial al 1520, a cualquier hora."
    ],
    eat: "Desayuno en el hospedaje, almuerzo en Tecpán y cena cerca de la casa, antes de bailar.",
    ev: [
      ["5:40 am", "Jaime sale solo al aeropuerto", "Queda a unos 5 min en carro. Los demás siguen durmiendo. El vuelo de Ariel (Avianca AV655) aterriza a las 5:50 am. Trae solo equipaje de mano: pasa migración y sale. Antes de salir, revisen si el vuelo viene a tiempo.", [], "A esa hora está oscuro: directo, con seguros puestos y Waze. Entren al parqueo oficial del aeropuerto, no esperen en la calle. Ariel espera adentro hasta que Jaime llegue."],
      ["6:30–7:00 am", "Jaime y Ariel regresan al hospedaje", "La hora depende de la fila en migración. Entren sin ruido: el edificio pide silencio hasta las 7. Descansan un rato: los dos vienen desvelados.", ["rest"], "Ariel se identifica en recepción con su pasaporte o DUI: confirmen antes con la anfitriona que puede hacerlo a esa hora. Directo, sin paradas en la ciudad."],
      ["9:00 am", "Desayuno en el hospedaje y maletas", "Compren algo el jueves antes de salir o pidan a domicilio.", []],
      ["10:00 am", "Check-out y salida al lago", "Dejen el apartamento vacío antes de las 11 am: después cobran una tarifa extra de limpieza. Panamericana (CA-1) → Tecpán → Los Encuentros → Sololá → Panajachel: 3 a 4 h, ya sin la hora pico de Chimaltenango.", ["warn"], "Que empiece manejando Angel, para que Jaime descanse."],
      ["~12:00 pm", "Almuerzo en Tecpán", "Unos 45 min.", [], "Restaurante con parqueo vigilado. No dejen maletas a la vista."],
      ["~3:00 pm", "Check-in en la casa de Panajachel", "Reciben desde las 3 pm, con cerradura inteligente. Está a una cuadra de la Calle Santander y tiene parqueo adentro. Desde la 1 pm se puede entrar por Q250 extra, si lo piden antes.", [], "La bajada de Sololá es empinada: marcha baja."],
      ["3:15–6:00 pm", "Siesta larga", "Jaime y Ariel vienen desvelados. Sin esta siesta, la fiesta no rinde.", ["rest"]],
      ["6:45 pm", "Cena y previa", "Cenen bien antes de tomar.", [], "Ir y volver en grupo por calles iluminadas."],
      ["8:30 pm", "Salir a bailar en Panajachel", "Primero Tipzy Goat: el viernes es su noche de reggaetón, con cierre a la 1 am. Lleguen antes de las 9: su Instagram (7 dic) pone el happy hour de 6 a 9. Si no les gusta, Lena's Atlantis. Confirmen esa semana que hay evento.", ["tbd", "warn"], "Vayan y vuelvan los seis juntos por calles iluminadas. Poco efectivo y una sola tarjeta. Nada de lancha ni carro. Si alguien ya no da, vuelve acompañado."],
      ["1:00 am", "A dormir, sin alarma", "El sábado no hay nada antes de las 10 am.", ["rest"]]
    ]
  },
  {
    date: "2027-01-16", dow: "Sáb", title: "Dormir tarde y Casa del Mundo",
    places: ["panajachel", "jaibalito", "panajachel"],
    ask: "¿Cómo reservo almuerzo para seis en La Casa del Mundo?",
    ojo: [
      "Lago: el 25 de diciembre un negocio de Panajachel avisó de vientos muy fuertes. El 17 hallaron muerto a un turista que había salido en kayak; la causa se investiga. Si hay viento, no naveguen ni naden.",
      "El oleaje llega a su punto más alto cerca de las 2 pm (TikTok, 18 dic). Por eso el regreso es a la 1. Siéntense en medio de la lancha.",
      "Muelle: hay carteristas y cobran de más a turistas. Lleven billetes de Q5, Q10 y Q20 para pagar exacto, al llegar y no al subir.",
      "No caminen entre pueblos por la orilla del lago: esos senderos tienen avisos de asaltos. Siempre en lancha.",
      "Compras en Calle Santander: pregunten el precio antes y paguen en efectivo."
    ],
    eat: "Desayuno ligero, almuerzo en La Casa del Mundo y cena temprana en Panajachel.",
    ev: [
      ["Hasta las 10:00", "Dormir sin alarma", "Después de la fiesta, primero descansar.", ["rest"]],
      ["10:00 am", "Desayuno ligero", "En la casa y algo rápido: el almuerzo ya va reservado.", []],
      ["10:45 am", "Lancha a Jaibalito: La Casa del Mundo", "Unos 20 min; lancha pública, Q25. Hotel en un risco al que solo se llega en lancha. Reserven antes: según TikTok (oct a dic 2026), ya no entran sin reserva de desayuno o almuerzo. Son Q100 por persona, que se descuentan de la cuenta. Lleven efectivo.", ["tbd", "res"], "Chaleco puesto. Si el lago está picado, no vayan. Pregunten a qué hora pasan las lanchas de regreso."],
      ["11:15 am", "Nadar y almorzar", "Una sola parada, sin correr. Al reservar, pregunten desde qué hora sirven almuerzo. La vista gusta mucho; a un visitante no le gustaron la comida ni el servicio (TikTok, 13 dic). San Marcos queda para el domingo.", [], "El agua es fría y honda. Con resaca o alcohol, no salten. Los demás, de a uno y con alguien mirando."],
      ["1:00 pm", "Regreso a Panajachel", "Antes de las 2, cuando el lago suele estar más picado. Si ven el lago picándose, vuelvan antes.", ["warn"], "Chaleco puesto todo el viaje."],
      ["1:30–5:30 pm", "Descanso", "En la casa o de compras por Calle Santander, con calma.", ["rest"]],
      ["6:00 pm", "Atardecer y cena temprana", "Cena ligera cerca de la casa. Dejen listas la linterna, la chumpa y el efectivo del tour.", [], "Vuelvan en grupo por calles iluminadas. Esta noche, sin alcohol: el domingo suben al Rostro Maya."],
      ["8:30 pm", "A dormir", "El domingo los recogen a las 4 am: así duermen unas 7 horas.", ["rest"]]
    ]
  },
  {
    date: "2027-01-17", dow: "Dom", title: "Rostro Maya, San Juan y San Marcos",
    places: ["panajachel", "rostro-maya", "san-juan", "san-marcos", "panajachel"],
    ask: "¿Qué tour al Rostro Maya recoge en Panajachel y cuánto cobra?",
    ojo: [
      "Rostro Maya: es de los puntos con más reportes de asaltos, sobre todo antes de amanecer. Solo con tour y guía con gafete.",
      "Lancha: antes de subir, vean que haya chaleco para los seis y que no vaya sobrecargada. Lo recomendaron en prensa el 17 y el 18 de diciembre, por el viento.",
      "Lanchas: la tarifa es Q25, pero a turistas les piden hasta Q50. Pregunten el precio antes de subir, paguen al llegar y solo ese trayecto. No crean lo de «es la última».",
      "Compras en Calle Santander: pregunten el precio antes y paguen en efectivo."
    ],
    eat: "Desayuno en San Juan: no encontramos un lugar con datos confiables, pidan sugerencia al guía. Almuerzo y última cena, en Panajachel. Crossroads Café cierra los domingos.",
    ev: [
      ["4:00 am", "Tour al Rostro Maya (Nariz del Indio)", "Con tour que los recoja en la casa en carro: a esa hora no hay lanchas públicas (la primera sale a las 7 am). Subida corta pero empinada, 30–45 min desde Santa Clara La Laguna. Tours locales con transporte Q100–200 por persona (livinginguatemala, 2026); en páginas como Expedia, $35–88. Una viajera pagó Q85 en noviembre, saliendo de San Pedro y San Juan, no de Panajachel. Lleven linterna, chumpa y efectivo para la entrada (precio: Dato no disponible).", ["res", "warn"], "Reserven con un operador con buenas reseñas y guía local con gafete, y confirmen quién los recoge. Nunca suban por su cuenta de noche: ha habido asaltos en senderos. Un operador no lo recomienda a personas con asma."],
      ["Amanecer", "Ver salir el sol sobre el lago y los volcanes", "Si el pronóstico de la noche anterior dice nublado, cancelen, duerman y vayan a San Juan en lancha: con nubes no se ve nada y el lunes ya no hay tiempo.", ["tbd"], "Quédense con el guía y lejos de la orilla del barranco para las fotos."],
      ["8:30", "Bajar a San Juan La Laguna y desayunar", "El cerro queda arriba de San Juan. Pidan al tour que los deje ahí en vez de volver a Panajachel.", [], "Bajen por el camino que indique el guía, todos juntos."],
      ["9:15", "Pasear San Juan", "Escojan una o dos cosas, no todo: ver cómo tiñen y tejen el algodón en una cooperativa (en MayAchik' el recorrido de 20 min es gratis, según livinginguatemala), probar chocolate o café, y caminar entre los murales. Es domingo: pregunten antes qué cooperativas abren.", [], "Celular y billetera en bolsa de adelante. Pregunten el precio antes de comprar o subirse a un tuk-tuk."],
      ["10:30", "Lancha a San Marcos La Laguna", "Queda de paso hacia Panajachel. Desde San Pedro cuesta Q10 y tarda unos 15 min (livinginguatemala); desde San Juan queda más cerca, pero confirmen el precio en el muelle.", ["tbd"], "Si hay viento o ya están cansados, sáltense San Marcos y vuelvan directo a Panajachel."],
      ["10:45", "Paseo corto por San Marcos", "Un café y las callecitas a pie. El Cerro Tzankujil, para tirarse al lago, cuesta unos Q20–25: solo si les alcanza el tiempo.", ["tbd"], "Al lago, solo quien nade bien. Celular y billetera adelante."],
      ["12:00 pm", "Lancha pública de regreso a Panajachel", "Q25 por persona, 20–25 min. Pregunten el precio antes de subir y no la dejen para más tarde: el lago se pica más cerca de las 2.", ["warn"], "Chaleco puesto todo el viaje y no suban a lanchas sobrecargadas."],
      ["12:45 pm", "Almuerzo en Panajachel", "Algo cerca de la casa, para llegar pronto a la siesta.", []],
      ["1:45–4:30 pm", "Siesta larga", "Se levantaron a las 3:30 am y el lunes hay que manejar.", ["rest"]],
      ["4:30 pm", "Últimas compras y maletas", "Dejen las maletas hechas antes de cenar.", []],
      ["6:00 pm", "Última cena juntos en Panajachel", "Temprano, para dormir bien.", [], "Vuelvan caminando en grupo. Los que manejan el lunes, incluido quien vaya a Chalatenango: sin alcohol."],
      ["8:30 pm", "A dormir", "El lunes son unas 11 horas entre carretera y paradas.", ["rest"]]
    ]
  },
  {
    date: "2027-01-18", dow: "Lun", title: "Dejar a Ariel y volver a casa",
    places: ["panajachel", "aurora", "las-chinamas"],
    road: { label: "Hacia Sololá · CA-1", dir: "out" },
    ask: "¿Cuánto se tarda hoy de La Aurora a la frontera Valle Nuevo–Las Chinamas?",
    ojo: [
      "Camioneta con maletas: no la dejen sola en la parada de Tecpán. Uno se queda, o parqueen donde la vean.",
      "Aeropuerto: Ariel espera adentro, con su equipaje a la vista. Nada de cajeros ni taxis afuera.",
      "Carretera (Reino Unido, 18 dic): eviten viajar de noche cerca de la frontera. Salgan de La Aurora a las 2:15, sin alargar la despedida.",
      "Semáforos y colas en la capital: vidrios arriba y celulares abajo, por los ladrones en moto.",
      "Frontera: nada de cambistas ni tramitadores en la calle."
    ],
    obras: [
      "Los Encuentros y el libramiento de Chimaltenango: los mismos puntos del viernes. El derrumbe del 15 de diciembre fue en el sentido de regreso a la capital. Tengan una hora de margen.",
      "Salida de la capital por Carretera a El Salvador: se llena en la tarde, sobre todo desde las 4. La ruta por Muxbal también se carga.",
      "Hoyos cerca del km 50 de la ruta a El Salvador (TikTok, 25 oct): bajen la velocidad.",
      "CA-8: trabajos en Oratorio y Jalpatagua. Si hay cierre, la alterna es San Cristóbal, pero llegarían bastante más tarde.",
      "Los Chorros: antes de cruzar, revisen si hay cierre. De noche, mejor la alterna por Opico y Quezaltepeque que la de Jayaque, que es de montaña."
    ],
    eat: "Desayuno en Panajachel y almuerzo temprano en Tecpán. Lleven algo para comer en la tarde.",
    ev: [
      ["7:30 am", "Desayuno y cargar la camioneta", "Sin madrugar: la salida es a las 9.", [], "Carguen en la mañana, no la noche anterior."],
      ["9:00 am", "Salida del lago", "De 3 a 4 h hasta el aeropuerto, ya pasada la hora pico de Chimaltenango.", ["warn"], "Revisen @ProvialOficial antes de salir. Si hay bloqueo en Los Encuentros, salgan antes."],
      ["~11:00 am", "Almuerzo temprano en Tecpán", "Máximo 45 min, para llegar con margen.", [], "Restaurante con parqueo vigilado."],
      ["2:00 pm", "Dejar a Ariel en La Aurora", "Su vuelo Avianca AV654 sale a las 8:00 pm. Lleva solo equipaje de mano. Que haga antes el check-in en línea.", [], "Déjenla en el área de salidas. De ahí, directo a la carretera."],
      ["2:15 pm", "Salida a la frontera Valle Nuevo–Las Chinamas", "121 km, unas 2 h y media sin tráfico, por Barberena y Jalpatagua. Salir antes de las 3 ayuda a evitar la cola de la tarde.", ["warn"], "Paren solo en gasolineras grandes. No se detengan si alguien les hace señas."],
      ["~5:00 pm", "Cruzar la frontera", "Lleven hecho el prechequeo migratorio. Tiempo en la fila: Dato no disponible.", ["warn"], "Documentos a mano y dinero guardado."],
      ["~8:00 pm", "Llegar a Santa Tecla", "106 km desde la frontera, cerca de 1 h 40 sin tráfico. Oscurece cerca de las 6: casi todo este tramo es de noche.", ["warn"], "Directo y sin paradas, con Waze y ubicación en vivo. Si a las 3 pm no han salido de la capital, llegarán después de las 8:30."],
      ["~8:15 pm", "Jenny y Milton siguen a Chalatenango", "90 km, cerca de 1 h y media sin tráfico: llegan cerca de las 10 pm. Pasen las maletas a su carro y salgan de una vez.", ["warn"], "El que maneje a Chalatenango descansa en la Kia desde la frontera y no toma alcohol el domingo. Tanque lleno desde el jueves, para no parar. Ubicación en vivo y aviso en el grupo al llegar. Si hay sueño, no salgan."]
    ]
  }
];

/* Planes según el ánimo del grupo, por día.
   on = { día del mes: cuándo hacerlo ese día }. Un plan solo sale en los días que tiene en "on".
   Un ánimo sin planes ese día no se muestra. safe = nota de seguridad para ese plan */
const MOODS = [
  { id: "tranqui", name: "Tranquilos", plans: [
    { t: "Dormir temprano", n: "Descansen, sobre todo los que manejan.", on: { 14: "En la noche: Jaime sale al aeropuerto a las 5:40 am y todos viajan al lago a las 10.", 16: "8:30 pm: el domingo los recogen a las 4 am.", 17: "8:30 pm: el lunes es día de carretera." } },
    { t: "Desayuno largo sin alarma", n: "Cocinar en la casa o desayunar en Calle Santander.", on: { 17: "En la mañana, si deciden no ir al Rostro Maya." } },
    { t: "Tarde de descanso en la casa", n: "Con snacks del súper. Cero carro, cero lancha.", on: { 15: "3:15 a 6:00 pm, antes de la fiesta. Es el plan del día.", 16: "1:30 a 5:30 pm. Es el plan del día.", 17: "1:45 a 4:30 pm. Es el plan del día." } },
    { t: "Compras de artesanías en Calle Santander", n: "Regateen con amabilidad; precios en Tips › Precios útiles.", on: { 16: "En la tarde, antes de cenar.", 17: "4:30 pm: última oportunidad para los recuerdos." } },
    { t: "Atardecer en el muelle de Panajachel", n: "A pocos minutos a pie. En enero oscurece cerca de las 6 pm.", safe: "Volver a la casa apenas oscurezca, en grupo.", on: { 15: "Antes de las 6 pm, si alguien no quiere siesta.", 16: "Antes de las 6 pm, antes de cenar.", 17: "Antes de las 6 pm, para despedirse del lago." } }
  ] },
  { id: "aventura", name: "Aventura", plans: [
    { t: "Amanecer en el Rostro Maya (Nariz del Indio)", n: "Tour de 4 am que recoge en la casa, Q100–200 por persona con transporte (inicio de 2026).", safe: "Solo con tour y guía local con gafete: ha habido asaltos en senderos. Nunca subir por su cuenta de noche.", on: { 17: "4:00 am. Es el plan del día. Si está nublado, ya no hay otro día." } },
    { t: "Tirarse al lago en La Casa del Mundo", n: "Jaibalito, solo en lancha (~20 min). Con reserva de almuerzo: Q100 por persona, que se descuentan de la cuenta.", safe: "Solo los que nadan bien, sin alcohol, y volver antes del viento de la tarde.", on: { 16: "11:15 am. Es el plan del día. Con resaca, no salten." } },
    { t: "Plataforma de Cerro Tzankujil", n: "San Marcos La Laguna: senderito y salto al lago. Horario: Dato no disponible.", safe: "De día, en grupo, chaleco en la lancha.", on: { 16: "Al mediodía, solo si cambian Casa del Mundo por San Marcos.", 17: "Cerca de las 11 am, durante el paseo por San Marcos, si alcanza el tiempo." } },
    { t: "JetSki", n: "Selina Atitlán (Panajachel) alquila por hora. Precio: Dato no disponible.", safe: "Solo en la mañana: en la tarde sopla el xocomil. Chaleco siempre, nada de alcohol y lejos de lanchas y nadadores. Revisen el equipo y pregunten qué cubre el depósito antes de firmar.", on: { 17: "En la mañana, solo si no van al Rostro Maya." } },
    { t: "Tirolesas en la Reserva Natural Atitlán", n: "En Panajachel, sin lancha. Q375 o Q490 con entrada. Detalles en Tips › Planes turísticos.", safe: "Confirmen el límite de peso al reservar.", on: { 16: "Salida de 11 am o 1 pm, en lugar de Casa del Mundo.", 17: "Solo si no van al Rostro Maya: salida de 9 u 11 am." } },
    { t: "Parapente", n: "Q650–900 por persona. Reserven al menos un día antes.", safe: "Pidan la certificación del piloto. Con viento, no.", on: { 17: "Entre 8 y 11 am, solo si no van al Rostro Maya." } },
    { t: "Kayak en el lago", n: "Mejor temprano, con el lago calmado.", safe: "Chaleco puesto y cerca de la orilla. Con viento, no: el 17 de diciembre hallaron muerto a un turista que había salido en kayak.", on: { 17: "Temprano, solo si no van al Rostro Maya." } }
  ] },
  { id: "fiesta", name: "Fiesta", plans: [
    { t: "Previa en la casa", n: "Compras en el súper de la Calle Principal antes de que oscurezca.", on: { 15: "En la noche, antes de salir a bailar." } },
    { t: "Bailar en Panajachel", n: "Reggaetón en Tipzy Goat; plan B, Lena's Atlantis o El Aleph.", safe: "Ir y volver los seis juntos, caminando por calles iluminadas. Nada de lancha ni carro de noche.", on: { 15: "8:30 pm. Es la noche de fiesta del viaje." } },
    { t: "Brindis de despedida en la casa", n: "Después de la última cena juntos.", safe: "Angel, Jaime y quien maneje a Chalatenango: sin alcohol.", on: { 17: "En la noche, temprano: el lunes salen a las 9 am." } }
  ] },
  { id: "pueblos", name: "Pueblos y cultura", plans: [
    { t: "San Juan La Laguna", n: "Murales, tejidos y chocolate. El domingo llegan con el tour, bajando del Rostro Maya; desde Panajachel, lancha pública Q25.", safe: "Ir en la mañana y volver antes del viento de la tarde.", on: { 17: "8:30 a 10:30 am, al bajar del Rostro Maya. Es el plan del día." } },
    { t: "San Marcos La Laguna", n: "Cafés, callecitas a pie y el Cerro Tzankujil. Desde Panajachel, lancha pública Q25, 20–25 min; el domingo van desde San Juan, que queda más cerca: confirmen el precio en el muelle.", safe: "Ir en la mañana, volver antes de la 1 pm y llevar efectivo.", on: { 16: "A las 10:45 am, solo si cancelan La Casa del Mundo.", 17: "10:45 am a 12 pm, después de San Juan. Es el plan del día." } },
    { t: "Santa Catarina Palopó", n: "Casas pintadas a 10 min de Panajachel. Paseo corto.", safe: "Ir y volver de día; acuerden el precio antes: en diciembre a un turista le pidieron Q125 por el tuk-tuk.", on: { 16: "A las 11 am, en lugar de Casa del Mundo.", 17: "En la mañana, solo si no van al Rostro Maya ni a San Juan." } },
    { t: "Santiago Atitlán", n: "El pueblo más grande; Maximón con guía local.", safe: "De día y con guía. En noviembre circuló el caso de una turista a la que dos vendedoras siguieron hasta la lancha pidiéndole dinero. Una fuente reporta protestas en julio de 2026: pregunten cómo está antes de ir.", on: { 16: "A las 11 am, en lugar de Casa del Mundo." } },
    { t: "Mercado de Chichicastenango", n: "Solo jueves y domingo; 1–1.5 h en carro cada lado.", safe: "Cuidado con carteristas; volver con luz.", on: { 17: "Desde temprano, en lugar del Rostro Maya y San Juan." } }
  ] },
  { id: "comida", name: "Con hambre", plans: [
    { t: "Almorzar antes de salir", n: "Así no hay que parar en la carretera.", on: { 14: "Antes de las 2:00 pm: Jenny y Milton en Chalatenango, los demás en Santa Tecla." } },
    { t: "Cenar en el hospedaje", n: "Lleven algo de comer desde El Salvador o pidan a domicilio.", safe: "No salgan a caminar de noche por la ciudad.", on: { 14: "En la noche, al llegar (7:00–8:00 pm)." } },
    { t: "Desayuno en el hospedaje", n: "Algo sencillo, comprado el jueves o a domicilio.", on: { 15: "9:00 am, antes del check-out." } },
    { t: "Restaurantes de Calle Santander", n: "La lista con niveles de precio está abajo, en «Dónde comer».", on: { 15: "En la noche, antes de bailar.", 16: "En la noche, cena tranquila.", 17: "En la noche: última cena juntos." } },
    { t: "Probar comida típica", n: "Pepián, kak'ik, caldo de res, tamales: abajo, en «Dónde comer».", on: { 15: "En la cena.", 16: "En la cena.", 17: "Al almuerzo, de vuelta en Panajachel, o en la última cena." } },
    { t: "Cocinar todos en la casa", n: "Más barato. Súper y mercado en Tips › Supermercados.", on: { 15: "En la noche, antes de salir a bailar.", 16: "En la noche, si no quieren salir.", 17: "En la noche, para acabar lo que quede del súper." } },
    { t: "Desayuno sin prisa antes de salir", n: "En la casa, para acabar lo que quede del súper, o en un café.", on: { 18: "7:30 am." } },
    { t: "Almuerzo en el camino", n: "Restaurante Chichoy, en Tecpán (km 78).", safe: "Solo restaurantes grandes o gasolineras con parqueo.", on: { 15: "Cerca del mediodía, camino al lago.", 18: "Cerca de las 11 am, antes de dejar a Ariel." } }
  ] },
  { id: "frio", name: "Frío o lluvia", plans: [
    { t: "Chocolate caliente y tejidos en San Juan", n: "Si el lago está calmado en la mañana.", on: { 17: "En la mañana, aunque cancelen el Rostro Maya por nubes." } },
    { t: "Caldo o pepián caliente", n: "Comida caliente en un comedor de Panajachel.", on: { 15: "En la cena.", 16: "Al mediodía, si no salen en lancha.", 17: "12:45 pm, de vuelta en Panajachel." } },
    { t: "Juegos y película en la casa", n: "Lleven cartas o un juego de mesa.", on: { 15: "En la noche, si no salen a bailar.", 16: "En la tarde.", 17: "En la tarde o en la noche, con las maletas ya hechas." } }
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
  distance: "La casa está a una cuadra de la Calle Santander. Distancia exacta a cada súper: Dato no disponible.",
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
  { id: "aurora", name: "3. Aeropuerto La Aurora", note: "Zona 13, Ciudad de Guatemala. El jueves duermen cerca. Jaime va solo por Ariel el vie 15 a las 5:50 am (AV655) y vuelven al hospedaje. La dejan el lun 18 a las 2:00 pm, de camino a la frontera (su vuelo AV654 sale a las 8:00 pm)." },
  { id: "lago", name: "4. Al lago", note: "Panamericana (CA-1): Chimaltenango → Los Encuentros → Sololá → Panajachel. A veces hay bloqueos en Los Encuentros (hubo uno el 10 dic 2026): revisen @ProvialOficial antes de salir." },
  { id: "regreso", name: "5. Regreso", note: "Lago → La Aurora → Valle Nuevo–Las Chinamas → Santa Tecla. Llegan cerca de las 8 pm. Jenny y Milton siguen esa misma noche a Chalatenango y llegan cerca de las 10 pm." },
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
    "En enero oscurece cerca de las 6 pm. El jueves el último tramo a Ciudad de Guatemala será de noche: vayan directo y sin paradas. El lunes también será de noche el tramo de la frontera a Santa Tecla, y el de Jenny y Milton a Chalatenango. El resto del viaje, nada de carretera de noche.",
    "Camioneta: revisar frenos, llantas y refacción antes del viaje; la bajada de Sololá a Panajachel es empinada."
  ],
  note: "Permiso de Guatemala para carros extranjeros de turismo: Q160, según livinginguatemala.com (dic 2026). No está claro si aplica a placas salvadoreñas: confirmen con SAT Guatemala o en la frontera."
};

/* Comida. on = { día: qué comida }: solo sale en esos días. try = qué pedir, según guías y reseñas (null = Dato no disponible). price = nivel ($, $$, $$$) según livinginguatemala.com (dic 2026). Sin precios de menú publicados. */
const FOOD = [
  { name: "Restaurante Chichoy", town: "Tecpán · km 78 de la Interamericana", what: "Comida guatemalteca, para parar en el camino", try: null, price: null, note: "Bien calificado en Tripadvisor. Horario: Dato no disponible, confirmen antes de ir.", on: { 15: "Almuerzo", 18: "Almuerzo temprano" } },
  { name: "La Casa del Mundo", town: "Jaibalito · solo en lancha", what: "Restaurante del hotel, con vista al lago", try: null, price: null, note: "Solo con reserva: Q100 por persona, que se descuentan de la cuenta. Pagan en efectivo (TikTok, nov 2026).", on: { 16: "Almuerzo" } },
  { name: "Puestos del Mercado Municipal", town: "Panajachel", what: "Pepián, jocón, rellenitos", try: "pepián, jocón o hilachas, y rellenitos de postre.", price: "$", note: "Lo más auténtico y barato.", on: { 17: "Almuerzo" } },
  { name: "La Cocina de Sara", town: "Panajachel", what: "Comida casera guatemalteca", try: "el pepián con pollo.", price: "$", note: "", on: { 17: "Almuerzo" } },
  { name: "Posada de Don Rodrigo", town: "Panajachel", what: "Pepián, kak'ik, comida típica", try: "el kak'ik o el pepián.", price: "$$", note: "Buena para probar platos típicos.", on: { 16: "Cena", 17: "Cena" } },
  { name: "El Patio", town: "Panajachel", what: "Guatemalteca e internacional, menú del día", try: "el pepián.", price: "$$", note: "Clásico de locales para pepián.", on: { 17: "Almuerzo" } },
  { name: "Guajimbo's", town: "Panajachel · Calle Santander", what: "Parrilla, carnes", try: "la parrillada, con pan de ajo y salsa de hongos (se cobra aparte).", price: "$$", note: "A veces con música en vivo.", on: { 15: "Cena, antes de bailar" } },
  { name: "Hana", town: "Panajachel · en Casa Cakchiquel, junto a Humaya", what: "Japonés: sushi y ramen", try: "gyozas, tempura de camarón y tonkotsu don. El sushi tiene reseñas divididas.", price: "$$", note: "Abre a las 12 pm (Google Maps, nov 2026).", on: { 16: "Cena", 17: "Cena" } },
  { name: "Sunset Café", town: "Panajachel · orilla del lago", what: "Cena casual con vista", try: "la comida mexicana, que es su fuerte según Fodor's. Plato exacto: Dato no disponible.", price: "$$", note: "Para el atardecer. Lleguen unos 90 min antes para alcanzar mesa en la terraza.", on: { 16: "Atardecer" } },
  { name: "Sky Café", town: "Panajachel", what: "Café en azotea con vista al volcán", try: null, price: "$$", note: "Va bien para desayunar.", on: { 16: "Desayuno ligero", 18: "Desayuno" } },
  { name: "Crossroads Café", town: "Panajachel", what: "Café de especialidad, brunch", try: "el burrito de desayuno o el bowl de açaí. En reseñas también alaban el pastel de zanahoria.", price: "$", note: "Cerrado los domingos; lunes a sábado, 9 am–6 pm (Google Maps, oct 2026).", on: { 16: "Desayuno ligero" } },
  { name: "Circus Bar", town: "Panajachel", what: "Pizza, bar, música en vivo", try: "la pizza (es grande, para compartir) o los ravioles.", price: "$$", note: "Todos los días, mediodía a medianoche (Google Maps, oct 2026).", on: { 15: "Cena, antes de bailar" } },
  { name: "Carnívoros Pana", town: "Panajachel · cerca de Calle Rancho Grande", what: "Carnes a la parrilla, negocio familiar", try: "un corte de carne; viene con papa al horno, pan con ajo y ensalada.", price: "$$", note: "Entradas desde Q40 y carnes desde Q90 (TikTok, oct 2026). Viernes y sábado, cena de 6 a 9 pm según una guía: confirmen.", on: { 15: "Cena, antes de bailar", 16: "Cena" } },
  { name: "7 Caldos", town: "Panajachel · Calle Monte Rey", what: "Caldos y comida guatemalteca", try: "el pepián, que es lo más elogiado en reseñas. Los caldos tienen opiniones divididas.", price: "$$", note: "Un viajero comió pepián y antojitos por unos $20 (TikTok, 23 oct 2026). Abre a las 8 am; cierra a las 9 pm, y a las 10 pm viernes y sábado (Apple Maps).", on: { 16: "Cena", 17: "Almuerzo" } },
  { name: "Humaya", town: "Panajachel · dentro de Casa Cakchiquel", what: "Cocina guatemalteca creativa", try: "la Fiesta Crocante y el tiramisú de mole.", price: "$$$", note: "No encontramos reseñas de los últimos 3 meses; la última es de jun 2026. De 12 a 9 pm, cierra los lunes (Apple Maps).", on: { 17: "Cena especial" } },
  { name: "Deli Jasmín", town: "Panajachel", what: "Desayunos en un patio con jardín", try: null, price: null, note: "Sale en un video de desayunos del 19 dic 2026. Solo efectivo.", on: { 16: "Desayuno ligero", 18: "Desayuno" } },
  { name: "Flor de Café", town: "Panajachel", what: "Desayuno con vista al lago", try: null, price: null, note: "Una viajera lo recomienda por la comida y la vista (TikTok, 17 nov 2026).", on: { 16: "Desayuno ligero", 18: "Desayuno" } },
  { name: "Limoncello", town: "Panajachel", what: "Restaurante para almorzar", try: null, price: null, note: "Lo recomienda alguien que va seguido (TikTok, 28 oct 2026).", on: { 17: "Almuerzo" } },
  { name: "Hotel Atitlán (restaurante)", town: "Panajachel · extremo norte", what: "Cena elegante junto al lago", try: null, price: "$$$", note: "Si quieren una noche especial. Tiene brunch de fin de semana (OpenTable).", on: { 17: "Cena especial" } }
];
const PRICE_LEVELS = { "$": "Económico", "$$": "Gama media", "$$$": "Alta gama" };

/* [plato, descripción corta] */
const DISHES = [
  ["Pepián", "Guiso espeso de pollo o res en salsa de semillas tostadas, tomate y chiles. El más famoso del país."],
  ["Kak'ik", "Caldo rojo de chompipe (pavo) con tomate, chile y especias."],
  ["Jocón", "Guiso verde, casi siempre de pollo, con miltomate, cilantro y ajonjolí."],
  ["Rellenitos", "Bolitas fritas de plátano maduro, rellenas de frijol dulce. Van de postre."],
  ["Chuchitos", "Tamalitos de maíz con carne y salsa de tomate, con queso seco encima. Buenos para picar."],
  ["Tamales", "Masa suave con carne y recado (salsa), envuelta en hoja."],
  ["Mojarra frita", "Pescado entero frito. Pregunten si es del lago y si está fresco ese día."],
  ["Atol de elote", "Bebida caliente, dulce y espesa, de maíz tierno. Cae bien en las noches frías."],
  ["Café de Atitlán", "Se cultiva en las laderas del lago. En San Juan hay cooperativas que lo tuestan."],
  ["Pollo Campero", "Pollo frito de la cadena que nació en Guatemala. Para comparar con el de El Salvador."]
];

/* Planes turísticos fuera del itinerario, en orden de recomendación.
   Fuente principal: livinginguatemala.com (dic 2026). when = en qué día del viaje cabe */
const TOURS = [
  { name: "Tirolesas en la Reserva Natural Atitlán", price: "Q375 (X-Tremos) o Q490 (Ultra X-Tremos), con entrada incluida", what: "En Panajachel: no hace falta lancha. 8 cables en 1 h 30, o 7 cables en casi 2 h. Salidas a las 9, 11, 1 y 3; lleguen 30 min antes. Precios del 3 dic 2026.", when: "sábado, en la salida de 11 o 1, en lugar de Casa del Mundo.", safe: "Hay límite de peso y la información no coincide (220 o 250 lb): confirmen al reservar." },
  { name: "Senderos de la Reserva Natural Atitlán", price: "Q90 por adulto", what: "Caminatas de 20 min a 1 h, para ir con calma. Abre todos los días de 8 am a 5 pm. Precio de nov 2026.", when: "sábado al mediodía, en lugar de Casa del Mundo, o el domingo si no van al Rostro Maya.", safe: "Vayan de día y en grupo." },
  { name: "Tour de café en San Juan (cooperativa La Voz)", price: "Cerca de Q175 por persona", what: "Dura de 60 a 90 min. El precio viene de un viajero en 2024: pregunten antes.", when: "domingo, durante el paseo por San Juan. Escojan esto o los tejidos, y sáltense San Marcos para no correr.", safe: "Regresen en lancha a más tardar a las 12." },
  { name: "Tejidos en San Juan", price: "Recorrido de 20 min gratis; talleres de Q65 a Q275", what: "Ven cómo tiñen y tejen el algodón. El taller corto dura 1 h.", when: "domingo, durante el paseo por San Juan." },
  { name: "Mirador Kaqasiiwaan, en San Juan", price: "Q30 por persona, según TikTok", what: "Vista del lago desde lo alto del cerro, con subida a pie. Sale en una guía de TikTok de nov 2026. Confirmen el precio.", when: "domingo, durante el paseo por San Juan, si todavía tienen energía. Si no, sáltenlo.", safe: "Suban de día y en grupo, con agua. Lleven efectivo." },
  { name: "Mirador Jireh Chosiwan, en Santa Clara", price: null, what: "Lugar recreativo en un cerro, con vista al lago. Lo recomienda un video del 14 dic 2026, que lo llama muy barato.", when: "solo como plan B del Rostro Maya: está en el mismo municipio.", safe: "Confirmen precio, horario y acceso antes de ir." },
  { name: "Day pass en Zoola, San Pedro", price: "Q60 por persona (TikTok, nov 2026)", what: "Hostal con piscina, para pasar el día sin hospedarse.", when: "sábado de día, en lugar de Casa del Mundo.", safe: "Una reseña de marzo de 2026 dice que la piscina estaba sucia: pregunten cómo está. Regresen en lancha a la 1 pm, antes del oleaje." },
  { name: "Parapente sobre el lago", price: "Q650–900 por persona", what: "Vuelo de 15 a 35 min con piloto. Mejor entre 8 y 11 am. Reserven al menos un día antes.", when: "domingo en la mañana, solo si no van al Rostro Maya.", safe: "En Guatemala no hay una regulación formal: pidan la certificación del piloto y pregunten por el seguro. Si hay viento, no vuelen." },
  { name: "Ruinas mayas de Iximché", price: "Q50 por extranjero", what: "Sitio kaqchikel, a unos 90 min de Panajachel. Ocupa de 5 a 7 h en total.", when: "solo si cambian todo el domingo. Es más carretera: lo dejaríamos para otro viaje.", safe: "Salgan temprano y regresen con luz." }
];

/* Vestimenta y precios para salir. Solo Tipzy Goat publica precios; nadie publica el cover normal ni el código (27 dic 2026) */
const PARTY_INFO = {
  price: "Tipzy Goat (su web, 27 dic 2026): cerveza Q20–35, mixtos Q30, cocteles Q40–45. En happy hour: cuba libre o gin tonic Q15, 2 Gallo o Corona por Q40, cubetazo Q80. De los demás: Dato no disponible. Tipzy Goat cobró Q30 a Q50 en un evento especial del 28 de noviembre; cover de un viernes normal: Dato no disponible. Antes de sentarse, pregunten por el cover, el consumo mínimo y si la propina va incluida.",
  wear: "Código de vestimenta: Dato no disponible. Nuestra sugerencia: casual arreglado, con jeans o pantalón y tenis limpios o zapato cómodo, porque hay calles empedradas. Eviten sandalias, traje de baño y joyas. Lleven chumpa: de noche baja a unos 12 °C."
};

/* Fiesta. Fuentes: TikTok y web de Tipzy Goat (27 dic 2026), Google Maps, SalsaVida. Sócrates y Chapiteau se quitaron: sin publicaciones recientes en TikTok. Horarios cambian: confirmar. */
const PARTY = [
  { name: "Tipzy Goat", town: "Panajachel · Calle Principal, junto al banco G&T", what: "Bar neón con pista de baile, DJ y juegos (billar, futbolito, beer pong)", cover: null, note: "Nuestra primera opción: el viernes es su noche de reggaetón. Confirmen esa semana que hay evento. Abre hasta la 1 am, con happy hour de 6 a 9 pm según su Instagram (7 dic); su web dice hasta las 10." },
  { name: "Lena's Atlantis", town: "Panajachel · Calle Principal", what: "Restaurante de día y discoteca de noche, con DJ", cover: null, note: "Plan B del viernes: el 19 de noviembre anunciaba baile y tragos en su TikTok. El reguetón solo lo vimos en un video de un DJ, de mayo de 2026. Pregunten qué ponen ese viernes. Un listado indica DJ de miércoles a sábado, de 9 pm a 1 am: confirmen." },
  { name: "El Aleph", town: "Panajachel · zona viva", what: "Discoteca con DJ y mezclas en vivo", cover: null, note: "Sigue activa: el 24 dic 2026 anunció en TikTok su fiesta de fin de año. Tipo de música y horario de enero: Dato no disponible." },
  { name: "Bar Sublime", town: "San Pedro La Laguna", what: "DJ con bachata, salsa, reggaetón y house", cover: null, note: "Hay videos de fiestas de oct 2026. Solo si duermen en San Pedro esa noche: volver a Panajachel sería en lancha privada, de noche." },
  { name: "Circus Bar", town: "Panajachel", what: "Pizza, bar y música en vivo el fin de semana", cover: null, note: "Abre hasta medianoche (Google Maps, oct 2026). Bueno para empezar la noche." },
  { name: "Pana Rock Café", town: "Panajachel · Calle Santander", what: "Bar con rock latino y bandas en vivo", cover: null, note: "Es de rock, no de reggaetón. Martes a domingo hasta la 1 am (Google Maps, oct 2026). Anunció banda en TikTok en nov 2026. Una reseña se queja del consumo mínimo por mesa." }
];

/* Precios útiles (por persona). Fuentes y fechas en note. */
const PRICES = [
  { what: "Lancha pública Panajachel → San Juan / San Marcos / Santa Cruz", price: "Q25", note: "Asociación de Lancheros San Juan. A turistas a veces cobran Q25–50: pregunten el precio antes de subir." },
  { what: "Lancha Panajachel → San Pedro o Santiago", price: "Q25–50", note: "Varía; confirmar con el lanchero. Solo efectivo." },
  { what: "Lancha privada (toda la lancha)", price: "Q100–250", note: "De noche puede pasar de Q700." },
  { what: "Tuk-tuk Panajachel → Santa Catarina Palopó", price: null, note: "En diciembre a un turista le pidieron Q125 y lo denunció como abuso. Acuerden el precio total antes de subir." },
  { what: "Tour amanecer Rostro Maya (Nariz del Indio) con guía", price: "Q100–200", note: "Con transporte, tour local (livinginguatemala, inicio de 2026). En páginas en línea: $35–88. Desde San Pedro o San Juan, Q85 (TikTok, nov 2026)." },
  { what: "La Casa del Mundo (Jaibalito): reserva para almorzar", price: "Q100", note: "Se descuentan de la cuenta. Según tres videos de TikTok (oct a dic 2026). Solo efectivo." },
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
  "Dormir las 3 noches en el mismo lugar, en Panajachel: menos maletas en el carro y menos carretera.",
  "Ciudad de Guatemala: solo el aeropuerto y el hospedaje. No paseen, no salgan de noche ni se detengan en otras zonas. Hay una alerta de la Embajada de EE. UU. (5 dic 2026) por posibles ataques en bares de las zonas 4, 9, 10 y 16. No menciona Panajachel. Revísenla antes de salir.",
  "Salir a bailar solo en Panajachel, cerca de la casa, y volver los seis juntos. Nada de lancha ni carretera de noche.",
  "En semáforos y tráfico: vidrios arriba y celulares abajo. Cada quien marque *#06# y guarde su IMEI, para reportar el celular si se lo roban.",
  "Camioneta: nada a la vista dentro, y parquear en lugar cerrado o vigilado.",
  "Moverse en lancha entre pueblos y llegar a todo antes de que oscurezca.",
  "Nada de carretera de noche, salvo el final del jueves y el lunes desde la frontera (a Santa Tecla, y Jenny y Milton a Chalatenango). Directo y sin paradas. A Guatemala por Las Chinamas y al lago por la Panamericana (Sololá).",
  "En lancha: chaleco puesto todo el trayecto, cruzar temprano antes del viento xocomil y no subir a lanchas sobrecargadas.",
  "Senderos y volcanes solo con guía local con gafete. Ha habido asaltos en algunos senderos: al Rostro Maya vayan solo con tour que los recoja en la casa, nunca por su cuenta de noche.",
  "Saltos al lago (Casa del Mundo, Cerro Tzankujil): solo quien nade bien, sin alcohol, de a uno y con alguien mirando. El agua es fría y honda.",
  "No dejar bebidas solas ni aceptar invitaciones a fiestas privadas de desconocidos.",
  "Evitar tuk-tuks cuando se pueda (no están regulados) y acordar el precio total antes de subir; de noche, mejor caminar en grupo distancias cortas.",
  "Sacar dinero en cajeros dentro de bancos o negocios. Los cajeros del lago a veces se quedan sin efectivo.",
  "Llevar DUI o pasaporte original (en San Pedro pueden no aceptar fotocopia).",
  "Algunos lancheros dicen que «es la última lancha» para cobrar más: pregunten en el muelle."
];

/* Emergencias: solo números públicos. Nunca teléfonos personales aquí. */
const EMERGENCY = [
  { name: "ASISTUR (asistencia al turista, INGUAT)", num: "1500", tel: "1500", note: "Desde número guatemalteco. Antes se llamaba PROATUR." },
  { name: "ASISTUR desde celular extranjero", num: "+502 2290-2810", tel: "+50222902810", note: "" },
  { name: "ASISTUR WhatsApp", num: "+502 5188-1819", tel: null, wa: "50251881819", note: "Fuente no oficial; confirmar." },
  { name: "Provial (carretera, 24 horas)", num: "1520", tel: "1520", note: "Auxilio y estado de las rutas. Desde número guatemalteco." },
  { name: "Policía Nacional Civil", num: "110", tel: "110", note: "" },
  { name: "Bomberos Voluntarios", num: "122", tel: "122", note: "" }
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
  { id: "jetski", t: "JetSki el domingo en la mañana, en lugar del Rostro Maya" },
  { id: "sanmarcos", t: "San Marcos La Laguna el domingo, después de San Juan" },
  { id: "bailar-pana", t: "Salir a bailar el viernes en Panajachel" },
  { id: "sanjuan", t: "San Juan La Laguna el domingo, después del Rostro Maya" },
  { id: "chichi", t: "Cambiar el domingo por el mercado de Chichicastenango" },
  { id: "nariz", t: "Amanecer en el Rostro Maya el domingo (4 am, con tour que recoge en la casa)" },
  { id: "casa-mundo", t: "Casa del Mundo (Jaibalito) el sábado: nadar, tirarse al lago y almorzar" },
  { id: "kayak", t: "Kayak en el lago" },
  { id: "piscina", t: "Una tarde completa en la casa sin planes" }
];

/* Fuentes de la investigación */
const SOURCES = [
  ["Prensa Libre: estado de sitio en Zacapa, Izabal, Escuintla y dos municipios de San Marcos (17 dic 2026)", "https://www.prensalibre.com/guatemala/justicia/congreso-ratifica-prorroga-del-estado-de-sitio-en-zacapa-e-izabal-y-su-ampliacion-a-escuintla-y-dos-municipios-de-san-marcos-breaking/"],
  ["TikTok: cómo operan los ladrones en moto en la capital (4 dic 2026)", "https://www.tiktok.com/@chirmolpoliticogt/video/7715662264593812757"],
  ["TikTok: robo a una turista salvadoreña en la zona 1 (15 dic 2026)", "https://www.tiktok.com/@quetzaltv_gt/video/7719550279699401992"],
  ["TikTok: cobro de Q125 por un tuk-tuk en Panajachel (12 dic 2026)", "https://www.tiktok.com/@vivaguate75/video/7718473802849553694"],
  ["TikTok: turista acosada por vendedoras en Santiago Atitlán (21 nov 2026)", "https://www.tiktok.com/@vivaguate75/video/7710750750237805855"],
  ["TikTok: a qué hora se pica el lago (18 dic 2026)", "https://www.tiktok.com/@derekurizargt/video/7720655929984732417"],
  ["TikTok: lancha pública a La Casa del Mundo, Q25 (30 nov 2026)", "https://www.tiktok.com/@leidyjzb/video/7714026928818162957"],
  ["TikTok: tour al Rostro Maya desde San Pedro, Q85 (16 dic 2026)", "https://www.tiktok.com/@ivanaarendon/video/7719953263054916871"],
  ["TikTok: derrumbe en el libramiento de Chimaltenango, CIV (15 dic 2026)", "https://www.tiktok.com/@civ_guatemala/video/7719668881689726216"],
  ["TikTok: reparación del libramiento de Chimaltenango (12 dic 2026)", "https://www.tiktok.com/@lavozdexeladigital/video/7718424878512180500"],
  ["TikTok: choque en el km 103, Tecpán (26 dic 2026)", "https://www.tiktok.com/@titularguatemala/video/7723671821366611230"],
  ["TikTok: cómo visitar La Casa del Mundo (1 oct 2026)", "https://www.tiktok.com/@mundocondo/video/7691804487253576981"],
  ["TikTok: almuerzo en La Casa del Mundo (14 nov 2026)", "https://www.tiktok.com/@mariofoodblog/video/7708104826177064213"],
  ["TikTok: opinión de La Casa del Mundo (13 dic 2026)", "https://www.tiktok.com/@soyturista0730/video/7718804338579082509"],
  ["TikTok: aviso de viento en el lago (25 dic 2026)", "https://www.tiktok.com/@diegolikeatitlan/video/7723246888761330965"],
  ["TikTok: robo en un negocio de Panajachel (13 nov 2026)", "https://www.tiktok.com/@periodista.como.gt/video/7707536019104615701"],
  ["TikTok: hoyos en la ruta a El Salvador (25 oct 2026)", "https://www.tiktok.com/@yhzbiker/video/7700707844412165394"],
  ["Instagram: especiales y happy hour de Tipzy Goat (7 dic 2026)", "https://www.instagram.com/p/Dgq28GAEcZs/"],
  ["Prensa Libre: riesgos de navegar en Atitlán (17 dic 2026)", "https://www.prensalibre.com/guatemala/sucesos/muerte-de-turista-estadounidense-en-atitlan-cuales-son-los-riesgos-de-navegar-en-el-lago/"],
  ["elsalvador.com: Panajachel desde El Salvador (18 dic 2026)", "https://www.elsalvador.com/turismo/rutas-y-aventuras/navidad-panajachel-turismo-lago-atitlan/1309622/2026/"],
  ["Infobae: accidentes y controles en carretera (20 dic 2026)", "https://www.infobae.com/guatemala/2026/12/20/el-gobierno-de-guatemala-intensifica-operativos-de-seguridad-vial-antes-de-navidad-y-el-aumento-del-152-en-accidentes-de-transito-durante-2026/"],
  ["Infobae: Provial atiende en el 1520 las 24 horas (6 dic 2026)", "https://www.infobae.com/guatemala/2026/12/06/gobierno-de-guatemala-lanza-una-campana-vial-para-las-fiestas-de-fin-de-ano-y-equipa-a-provial-con-camaras-corporales/"],
  ["Revista E&N: alerta por posibles ataques a bares en la capital (7 dic 2026)", "https://www.revistaeyn.com/centroamericaymundo/ciudad-de-guatemala-refuerza-seguridad-tras-alerta-por-posibles-ataques-a-bares-y-discotecas-KM32857418"],
  ["TikTok: estafas en las lanchas del lago (ene 2026)", "https://www.tiktok.com/@ceviajes/video/7596129646463241483"],
  ["TikTok: papeles para entrar en carro a Guatemala (sep 2026)", "https://www.tiktok.com/@mamaderuta1/video/7681476798391012616"],
  ["TikTok: de El Salvador a Guatemala en carro (dic 2026)", "https://www.tiktok.com/@zelditaa/video/7720845358808550708"],
  ["TikTok: reguetón en Atlantis, Panajachel (may 2026)", "https://www.tiktok.com/@djruflexgt/video/7643982734330793237"],
  ["TikTok: Carnívoros Pana (oct 2026)", "https://www.tiktok.com/@pimela.cute/video/7696613608696089877"],
  ["TikTok: Humaya (jun 2026)", "https://www.tiktok.com/@pimela.cute/video/7648809049110367496"],
  ["TikTok: Lena's Atlantis (19 nov 2026)", "https://www.tiktok.com/@lenasatlantis/video/7709738504930053396"],
  ["TikTok: desayunos en Panajachel, Deli Jasmín (19 dic 2026)", "https://www.tiktok.com/@samanthasg49/video/7721122090094546183"],
  ["TikTok: desayuno en Flor de Café (17 nov 2026)", "https://www.tiktok.com/@gabrielatravels_/video/7708969263251328287"],
  ["TikTok: almuerzo en Limoncello (28 oct 2026)", "https://www.tiktok.com/@kaseymeetsworld/video/7701710178588183821"],
  ["TikTok: 7 Caldos (23 oct 2026)", "https://www.tiktok.com/@jaylonjahmal/video/7699942532465102093"],
  ["Tipzy Goat: bebidas y eventos (27 dic 2026)", "https://tipzygoat.com/daily-events/"],
  ["TikTok: Tipzy Goat", "https://www.tiktok.com/@tipzygoat"],
  ["TikTok: El Aleph (24 dic 2026)", "https://www.tiktok.com/@elaleph.panajache"],
  ["TikTok: Lago de Atitlán en 2 días (nov 2026)", "https://www.tiktok.com/@andresoguate/video/7712109058634943765"],
  ["TikTok: Mirador Jireh Chosiwan (dic 2026)", "https://www.tiktok.com/@angelbuka.gt/video/7719320536517463304"],
  ["TikTok: day pass en Zoola (nov 2026)", "https://www.tiktok.com/@atitlan_increible/video/7710064421271375105"],
  ["Hoteles en Panajachel: Pana Rock, reseñas (may 2022)", "https://www.hotelespanajachel.com/pana-rock/"],
  ["Tripadvisor: Pana Rock, reseñas", "https://www.tripadvisor.com/Restaurant_Review-g292008-d4546719-Reviews-Pana_Rock-Panajachel_Lake_Atitlan_Solola_Department_Western_Highlands.html"],
  ["Culture Trip: platos típicos de Guatemala", "https://theculturetrip.com/central-america/guatemala/articles/14-delicious-dishes-you-cant-leave-guatemala-without-trying"],
  ["Gobierno del Reino Unido: seguridad en Guatemala (actualizado el 18 dic 2026)", "https://www.gov.uk/foreign-travel-advice/guatemala/safety-and-security"],
  ["Atitlán Vida: robos y estafas en el lago (may 2026)", "https://atitlanvida.com/plan/safety/"],
  ["CRN: reparación del libramiento de Chimaltenango (dic 2026)", "https://crnnoticias.com/reparacion-libramiento-chimaltenango-conasa-diciembre-2026/"],
  ["La Hora: tráfico y carril reversible en Carretera a El Salvador (23 dic 2026)", "https://lahora.gt/nacionales/ralvarado/2026/12/23/autoridades-de-transito-reportan-alta-carga-vehicular-en-la-aguilar-batres-la-roosevelt-y-en-caes-now/"],
  ["La Hora: bloqueos del 31 de agosto de 2026", "https://lahora.gt/nacionales/jcortega/2026/08/31/bloqueos-de-transportistas-lunes-31-de-agosto-2026-now"],
  ["elsalvador.com: rutas alternas a Los Chorros (nov 2026)", "https://www.elsalvador.com/noticias/nacional/cierre-los-chorros-rutas-alternas/1302157/2026/"],
  ["Prensa Libre: obras en la CA-8 (jun 2026)", "https://www.prensalibre.com/guatemala/comunitario/ampliacion-de-la-ca-8-avanza-en-algunos-tramos-pero-aun-hay-proyectos-pendientes-hacia-la-frontera-con-el-salvador/"],
  ["Tripadvisor: Restaurante Chichoy", "https://www.tripadvisor.com/Restaurants-g3464638-Tecpan_Chimaltenango_Department.html"],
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
