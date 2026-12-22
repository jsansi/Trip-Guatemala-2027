# Proyecto: Trip Guatemala 2027 (Atitlán con la gente)

App web del viaje grupal al Lago Atitlán (14–18 ene 2027). Mejora del proyecto Colombia (`jsansi/Trip-Colombia-2026`).
Viajeros (grupo final): Jaime, Ariel, Angel, Nicole, Jenny, Milton. Salen el jueves 14 en la tarde, todos en la camioneta prestada de Walter (hermano de Ariel); Ariel aterriza en La Aurora el vie 15 a las 5:50 am.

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
- `data.js`: **todo el contenido** (TRIP, PEOPLE, CARS, PENDING, DAYS, PLACES, ROUTE, BORDER, FOOD, PARTY, PRICES, CLIMA, LOOKS, SAFETY, EMERGENCY, CHECK, VOTES, SOURCES). Casi todo cambio se hace aquí.
- `app.js`: lógica (pestañas, mapa SVG del lago, conversor con tasa de open.er-api.com y respaldo, gastos, votos, checklist, botón IA).
- `styles.css`: diseño «Carta del lago». Tokens en `:root`.
- `index.html`: estructura de las 5 vistas (Inicio, Plan, Votar, Dinero, Guía; la IA es un botón) y las hojas (IA, conversor, importar gastos).
- `sw.js`: funciona sin internet. **Subir `VERSION`** cada vez que se publiquen cambios.
- `PRODUCT.md`, `.impeccable/`: contexto de diseño (skill Impeccable). Para cambios visuales usar Impeccable, no Taste.

## Sin servidor
- Gastos, votos y checklist se guardan en cada celular (localStorage). Se comparten por WhatsApp; el link de gastos (`#g=...`) permite cargar la misma lista en otro celular.
- El botón IA abre ChatGPT (`chatgpt.com/?q=`), Claude (`claude.ai/new?q=`) o copia la pregunta para Gemini. Sin claves de API ni costos.

## Flujo de publicación
1. Editar → `node --check app.js data.js sw.js`.
2. Probar local: `python -m http.server 8765` y abrir `http://127.0.0.1:8765`.
3. Revisar que no haya datos privados. Subir `VERSION` en `sw.js`.
4. `git add` + `git commit` + `git push` → Pages se actualiza en 1–2 min.
