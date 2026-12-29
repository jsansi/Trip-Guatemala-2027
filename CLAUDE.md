# Proyecto: Trip Guatemala 2027 (Atitlán con la gente)

App web del viaje grupal al Lago Atitlán (14–18 ene 2027). Mejora del proyecto Colombia (`jsansi/Trip-Colombia-2026`).
Viajeros (grupo final): Jaime, Ariel, Angel, Nicole, Jenny, Milton. Jenny y Milton salen de Chalatenango el jueves 14 a las 12:00; de Santa Tecla salen todos a las 2:00 pm por Las Chinamas–Valle Nuevo (plan B: San Cristóbal), todos en la camioneta prestada de Walter (hermano de Ariel); Ariel aterriza en La Aurora el vie 15 a las 5:50 am.

- Carpeta local: `Documents/CLAUDE CODE/GUATEMALA`
- Repo: https://github.com/jsansi/Trip-Guatemala-2027 (público, rama `main`)
- Página: https://jsansi.github.io/Trip-Guatemala-2027/

## Cómo trabajar con Jaime
- Jaime **no es programador**: explicar en español, paso a paso, y decir qué debe ver cuando sale bien.
- Él deja capturas, PDFs y links en `privado/` y avisa. Leerlos, extraer los datos y actualizar `data.js`.
- No inventar precios, horarios ni datos. Sin dato: `null` en `data.js` → la página muestra «Dato no disponible». Precios aproximados siempre con fuente y fecha.

## Reglas de privacidad (IMPORTANTE)
- `privado/` está en `.gitignore`: **nunca** subirlo ni copiar su contenido sensible a archivos versionados.
- La página es **pública**. SÍ se publica: nombres de pila, fechas, pueblos, números de vuelo y horarios, nombre del hotel + zona, modelo de los autos.
- NO se publica: códigos de reserva, números de boleto, pasaportes/DUI, apellidos, correos, teléfonos de viajeros, placas, direcciones exactas, información médica o alimentaria.
- Antes de cada push, buscar en los archivos términos sensibles.

## Dónde está cada cosa
- **Versión vigente: `atitlan.html`** (con `atitlan.css` y `atitlan.js`), la que hizo Ariel. `index.html` ya no se usa (decisión de Jaime, 29 dic 2026): abre, revisa y muestra siempre `atitlan.html`. Las dos comparten `data.js` y `app.js`.
- `data.js`: **todo el contenido** (TRIP, PEOPLE, CARS, PENDING, DAYS, PLACES, ROUTE, BORDER, FOOD, TOURS, PARTY, PRICES, CLIMA, LOOKS, SAFETY, EMERGENCY, CHECK, VOTES, SOURCES). Casi todo cambio se hace aquí.
- `app.js`: lógica (etapas, secciones plegables con pastillas de estado, mapa SVG del lago, clima en tiempo real con Open-Meteo, conversor con tasa de open.er-api.com y respaldo, pagos y cómo dividirlos, votos, checklist).
- `styles.css`: diseño «Camioneta pintada» (rótulo negro, franjas de colores, Anton + Work Sans). Tokens en `:root`.
- `index.html`: cuatro pestañas: **Antes del viaje** (pendientes, hospedaje, votos, camioneta, frontera, maleta, clima y ropa), **Durante el viaje** (solo lo que cambia con el día elegido: itinerario, robos y estafas `ojo`, obras y tráfico `obras`, restaurantes por día `on`, planes; más clima en vivo y emergencias), **Tips** (recomendaciones fijas: platos típicos, planes turísticos, bailar, súper, pueblos, precios, seguridad) y **Dinero** (conversor y pagos). Hojas: conversor e importar pagos. Sin botón de IA (Jaime lo quitó).
- `sw.js`: funciona sin internet. **Subir `VERSION`** cada vez que se publiquen cambios.
- `PRODUCT.md`, `.impeccable/`: contexto de diseño (skill Impeccable). Para cambios visuales usar Impeccable, no Taste.

## Sin servidor
- Gastos, votos y checklist se guardan en cada celular (localStorage). Se comparten por WhatsApp; el link de gastos (`#g=2....`) junta los pagos con los del otro celular (por `id`, gana la versión más nueva; no reemplaza la lista).
- Clima (Open-Meteo) y tasa de cambio (open.er-api.com) son gratis y sin clave; se guardan en el celular para verlos sin señal.
- Pagos: por defecto «cada quien paga algo» (cada pago lleva día, quién pagó y entre quiénes se divide); también «una sola tarjeta». El link guarda índices de PEOPLE, EXPENSE_CATS y EXP_DAYS: no cambies su orden durante el viaje.
- En itinerario y recomendaciones no se menciona quién pidió un lugar: solo el lugar.

## Flujo de publicación
1. Editar → `node --check app.js data.js sw.js`.
2. Probar local: `python -m http.server 8765` y abrir `http://127.0.0.1:8765`.
3. Revisar que no haya datos privados. Subir `VERSION` en `sw.js`.
4. `git add` + `git commit` + `git push` → Pages se actualiza en 1–2 min.
