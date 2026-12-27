---
name: Trip Guatemala 2027
description: Camioneta pintada. La app del viaje vestida con el rótulo de destino y las franjas de las camionetas de Guatemala.
colors:
  ink: "#141414"
  ink-2: "#4A4A48"
  paper: "#FFFFFF"
  ground: "#F2F1EE"
  line: "#DEDCD6"
  red: "#C8202F"
  red-l: "#FBE3E5"
  yellow: "#F4C21B"
  yellow-l: "#FDF1C7"
  yellow-d: "#7A5A00"
  green: "#1F8A4C"
  green-l: "#DDF1E4"
  blue: "#1B4FA0"
  blue-l: "#DCE6F6"
typography:
  display:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "2.6rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "0.02em"
  countdown:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "3.4rem"
    fontWeight: 400
    lineHeight: 0.9
    fontFeature: "\"tnum\" 1"
  headline:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "1.9rem"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "0.01em"
  title:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "0.01em"
  row-title:
    fontFamily: "Work Sans, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: "Work Sans, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Work Sans, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.06em"
rounded:
  r-s: "8px"
  r: "12px"
  pill: "999px"
spacing:
  s1: "4px"
  s2: "8px"
  s3: "12px"
  s4: "16px"
  s5: "24px"
  s6: "32px"
components:
  board:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.yellow}"
    typography: "{typography.display}"
    padding: "16px 16px 12px"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.yellow}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "48px"
  button-ghost:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "48px"
  button-ghost-hover:
    backgroundColor: "{colors.ground}"
  button-call:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.red}"
    rounded: "{rounded.pill}"
    height: "44px"
  pill-falta:
    backgroundColor: "{colors.red}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
  pill-proceso:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
  pill-listo:
    backgroundColor: "{colors.green}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
  segment-selected:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    height: "44px"
  day-tab:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.r}"
    height: "60px"
  day-tab-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.yellow}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.r-s}"
    padding: "0 12px"
    height: "48px"
  tabbar:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.yellow}"
    height: "64px"
---

# Design System: Trip Guatemala 2027

## Overview
**Creative North Star: "Camioneta pintada"**

La página es la carrocería de una camioneta guatemalteca. Arriba va el rótulo de destino: una tabla negra con la palabra ATITLÁN en mayúsculas Anton amarillas. Debajo corren las franjas de la pintura (rojo, amarillo, verde, azul) en bandas duras, sin degradado. Esas mismas franjas separan cada etapa del viaje y coronan la barra de abajo. El resto es blanco y tinta: filas regladas con una raya de 2px, sin tarjetas y sin sombras, como las letras pintadas a mano sobre la lámina.

El sistema rechaza el molde de app de viajes (tarjetas blancas con sombra y un solo azul). El color no decora: dice el estado. Rojo es lo que falta, amarillo lo que está en proceso, verde lo que está listo, azul el agua y la selección. Anton se reserva para lo que se lee de lejos (rótulos, cifras, cuenta regresiva); Work Sans carga todo lo que se lee de cerca.

**Key Characteristics:**
- Rótulo negro con Anton amarillo en mayúsculas como cabecera fija de identidad.
- Franjas de librea en cuatro bandas duras al 25%: tira bajo el rótulo, raya de cada etapa, borde superior de la barra de pestañas.
- Filas regladas con raya de tinta de 2px entre secciones y línea de 1px dentro; cero tarjetas.
- Estado en pastillas pintadas Anton: rojo falta, amarillo en proceso, verde listo.
- Cifras en Anton con números tabulares; texto de lectura en Work Sans.
- Plano: ni sombras ni degradados, salvo las franjas.

## Colors
Paleta de carrocería pintada: tinta casi negra sobre blanco, con cuatro colores puros de librea que también son los colores de estado.

### Primary
- **Tinta de rótulo** (#141414): fondo del rótulo de destino, de la barra de pestañas y del botón principal; color de texto base y de las rayas de 2px.
- **Amarillo de rótulo** (#F4C21B): letras del rótulo, pestaña activa, texto del botón principal, pastilla «en proceso», selección de texto. Solo sobre tinta o como fondo.

### Secondary
- **Rojo de franja** (#C8202F): lo que falta, la cuenta regresiva, horas del itinerario, deudas pendientes, emergencias y el botón de llamar. 5.9:1 sobre blanco.
- **Verde de franja** (#1F8A4C): listo, resultado del conversor, barra de la maleta, pros de cada hospedaje. 4.6:1 sobre blanco.
- **Azul de franja** (#1B4FA0): agua del mapa, segmento seleccionado, enlaces, foco y temperatura actual.

### Tertiary
- **Tintes claros** (rojo #FBE3E5, amarillo #FDF1C7, verde #DDF1E4, azul #DCE6F6): fondo de etiquetas del plan y filas seleccionadas, siempre con el color pleno de su familia como texto.
- **Ocre de texto** (#7A5A00): texto sobre amarillo claro, nunca otro uso.

### Neutral
- **Papel** (#FFFFFF): fondo de toda la página.
- **Gris secundario** (#4A4A48): texto secundario, notas, flechas. 7.9:1 sobre blanco.
- **Tinte de suelo** (#F2F1EE): chips, casillas, barra de progreso vacía, hover de botones fantasma. Nunca el fondo de la página.
- **Línea** (#DEDCD6): rayas de 1px entre filas dentro de una sección y borde de campos en reposo.

### Named Rules
**The Livery Band Rule.** Las únicas «degradaciones» permitidas son las franjas de librea: cuatro bandas duras en orden rojo, amarillo, verde, azul, cada una al 25%. Nunca un degradado suave.

**The Painted Status Rule.** Rojo, amarillo y verde significan falta, en proceso y listo. No se usan como adorno; si algo es rojo, algo falta o urge.

**The Yellow-Never-On-White Rule.** El amarillo pleno nunca es texto sobre blanco: va sobre tinta o como fondo con texto tinta.

**The Traveler Dot Rule.** Cada viajero conserva su color fijo de `PEOPLE` en `data.js` como punto de 10px junto a su nombre; esos colores no entran en la paleta de la interfaz.

## Typography
**Display Font:** Anton (con Impact, sans-serif), autoalojada en `assets/fonts/`. Mayúsculas condensadas de rótulo pintado, siempre peso 400, para nombres de etapa, títulos de bloque, cifras y pastillas.
**Body Font:** Work Sans (con system-ui, sans-serif), variable 400–700, autoalojada. Humanista y legible en sol directo; carga todo lo que se lee.

### Hierarchy
- **Display** (Anton 400, 2.6rem, 3.2rem desde 720px, interlineado 0.95, +0.02em, mayúsculas): solo el rótulo de destino.
- **Countdown** (Anton 400, 3.4rem, 0.9, tabular, rojo): los días que faltan junto al nombre de la etapa.
- **Headline** (Anton 400, 1.9rem, 1.05, +0.01em, mayúsculas): nombre de la etapa (Antes del viaje, Durante, Dinero).
- **Title** (Anton 400, 1.1–1.45rem, mayúsculas): títulos de bloque de Dinero, del día, de hospedaje, del carro y de las hojas.
- **Row Title** (Work Sans 700, 1.05rem, 1.25): título de cada sección plegable, con resumen de una línea en 0.86rem gris.
- **Body** (Work Sans 400, 16px, 1.5): texto corrido; notas en 0.82–0.92rem gris secundario.
- **Label** (Work Sans 700, 0.8rem, +0.06em, mayúsculas, gris): subtítulos que nombran un grupo dentro de una sección abierta y encabezados de tabla.
- **Cifras grandes** (Anton 1.2–3rem, tabular): totales, precios de hospedaje, temperatura, conversor (entrada 1.9rem, resultado 2.6rem verde).

### Named Rules
**The Board-Voice Rule.** Anton solo en mayúsculas o cifras, nunca en párrafos ni en texto de más de una línea corrida.

**The Tabular Figures Rule.** Toda cifra que se compara (precios, totales, horas, días, temperaturas) lleva `font-variant-numeric: tabular-nums`.

## Layout
Columna única centrada de 640px máximo con 16px de margen lateral (`.wrap`). El rótulo y la barra de pestañas ocupan todo el ancho, con su contenido alineado a la misma columna. La barra inferior fija mide 64px más el área segura; el cuerpo reserva ese espacio abajo.

Escala de espacios en múltiplos de 4: 4, 8, 12, 16, 24, 32px (`--s1` a `--s6`). Filas a 12px de padding vertical; secciones plegables con mínimo 68px de alto; cuerpo de sección 16px arriba y 24px abajo. Objetivos táctiles de 44px mínimo, 48px en botones y campos. Un solo punto de quiebre a 720px: el rótulo crece y las hojas pasan de cajón inferior a diálogo centrado.

## Elevation & Depth
Sistema plano. No hay sombras de elevación: la jerarquía viene de la tinta (rótulo y barra negros), las rayas de 2px y el color de estado. La única capa es el fondo de las hojas (`rgba(20, 20, 20, .5)`).

**Shadow Vocabulary:** ninguna sombra de elevación. El punto de voto lleva un anillo de separación (`0 0 0 2px #fff`) que funciona como borde, no como profundidad.

### Named Rules
**The Flat Lámina Rule.** Nada flota. Si un elemento necesita separarse, recibe una raya de tinta o un fondo de tinte, nunca una sombra.

## Shapes
Rayas rectas y pastillas redondas. Las secciones no tienen esquinas porque no son cajas: son franjas entre rayas de tinta de 2px. Las pastillas, botones, segmentos y chips son completamente redondos (999px). Los controles con contenido grande usan 12px (pestañas de día, conversor, mapa, marco de emergencias) y los campos de formulario y celdas del clima usan 8px. Las hojas abren con 18px arriba. Las etiquetas del plan usan 6px y la etiqueta «por definir» lleva borde discontinuo de 1px.

## Components

### Rótulo de destino
La cabecera de identidad. Fondo tinta, «ATITLÁN» en Anton amarillo, subtítulo «con la gente · fechas» en Work Sans 0.9rem gris claro, y a la derecha el chip «Convertir» con borde amarillo de 2px que se rellena de amarillo al pasar. Debajo, la tira de librea de 28px.

### Encabezado de etapa
Raya de librea de 10px a todo lo ancho, luego el nombre de la etapa en Headline y a la derecha la cuenta regresiva en Anton rojo. Una línea de entrada gris debajo.

### Secciones plegables (Signature)
`details` regladas: raya de tinta de 2px arriba de cada una y al final del grupo. El resumen muestra título en negrita, una línea de estado gris, la pastilla de estado y una flecha que gira 180° al abrir (0.2s). Al abrir, una línea de 1px separa el resumen del cuerpo. Al pasar, el título se vuelve azul.

### Pastillas pintadas
Anton 0.95rem en pastilla redonda, mínimo 32px. Rojo con blanco (falta), amarillo con tinta (en proceso), verde con blanco (listo), azul claro con azul (neutral). Vacías no se muestran.

### Botones
- **Principal:** pastilla tinta con texto amarillo, 48px, borde tinta de 2px; al pasar, #2A2A28.
- **Fantasma:** papel con borde tinta de 2px; al pasar, tinte de suelo.
- **Pequeño:** 44px, 0.9rem.
- **Hecho:** borde y texto verde. **Llamar:** borde y texto rojo, cifras tabulares.
- **Ícono:** círculo transparente de 44px, gris; al pasar, tinte y tinta.
Foco en todos: contorno azul de 3px con 2px de separación.

### Segmentos
Grupo redondo con borde tinta de 2px y divisiones de 2px; el seleccionado se pinta azul con texto blanco. Se usan en votos, modos y hospedaje, a todo el ancho cuando van en filas.

### Pestañas de día
Rejilla de botones de 60px con borde tinta de 2px y 12px de radio: día corto en mayúsculas pequeñas y número en Anton. Seleccionado: tinta con amarillo. Hoy: borde rojo de 3px.

### Etiquetas del plan
Pequeñas (0.74rem, 700) sobre tinte claro con el color pleno como texto: descanso azul, reserva amarillo/ocre, aviso rojo, listo verde, por definir gris con borde discontinuo.

### Campos y conversor
Campos de 48px con borde de línea de 2px y 8px de radio; al enfocar, borde tinta y contorno azul claro de 3px. El conversor usa un campo grande de 60px con borde tinta, moneda en Anton gris, entrada en Anton 1.9rem y resultado en Anton 2.6rem verde; atajos en pastillas con borde de línea que se oscurece al pasar.

### Barra de etapas
Barra inferior fija en tinta con la tira de librea de 8px encima. Cuatro destinos (ANTES, DURANTE, TIPS, DINERO) con ícono de trazo y etiqueta Anton 1rem; activo en amarillo con trazo más grueso, inactivo en #CFCDC6.

### Marco de emergencias
La única caja del sistema: borde rojo de 2px, 12px de radio, título Anton rojo. Siempre visible al final de Durante.

### Hojas
`dialog` como cajón inferior con 18px de radio arriba (centrado desde 720px), título Anton y botón de cerrar de ícono.

### Mapa del lago
SVG de tinta plana: agua azul de franja, tierra y volcanes en verdes apagados, carretera punteada tinta, ruta punteada amarilla, puntos blancos con borde tinta que se vuelven amarillos al seleccionarse.

## Do's and Don'ts

### Do:
- **Do** abrir cada vista con el rótulo tinta y Anton amarillo (#141414 / #F4C21B) y la tira de librea debajo.
- **Do** separar etapas con la raya de librea de 10px y secciones con raya de tinta de 2px.
- **Do** expresar estado con las pastillas pintadas: rojo #C8202F falta, amarillo #F4C21B en proceso, verde #1F8A4C listo.
- **Do** escribir todo lo que se lee en Work Sans y reservar Anton para mayúsculas y cifras tabulares.
- **Do** mantener objetivos táctiles de 44px mínimo y botones de 48px.
- **Do** mostrar el punto de color fijo de cada viajero junto a su nombre.

### Don't:
- **Don't** usar tarjetas con fondo, borde perimetral y sombra para agrupar contenido; el único marco es el de emergencias.
- **Don't** usar sombras de elevación ni degradados suaves; solo las franjas duras al 25%.
- **Don't** poner amarillo pleno como texto sobre blanco.
- **Don't** usar rojo, amarillo o verde como decoración sin significado de estado.
- **Don't** escribir párrafos en Anton ni usar Anton en minúsculas.
- **Don't** pintar el fondo de la página con el tinte de suelo (#F2F1EE).
