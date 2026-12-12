---
name: Trip Guatemala 2027
description: Carta del lago. La app del viaje dibujada como un mapa plano de Atitlán.
colors:
  cobalt: "#0E3A5C"
  cobalt-2: "#15496F"
  lake: "#2E7FA8"
  lake-l: "#CFE2EC"
  lake-d: "#1D6A91"
  basalt: "#2F4A2B"
  basalt-d: "#1E3320"
  mist: "#E9EEF0"
  paper: "#FFFFFF"
  sun: "#F2B233"
  sun-d: "#8A5A00"
  ink: "#12283A"
  muted: "#4E6272"
  line: "#D3DDE3"
  warn: "#B4471F"
  ok: "#2E6B3A"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "2.4rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.03em"
    fontFeature: "\"tnum\" 1"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "\"tnum\" 1"
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 700
    lineHeight: 1.5
rounded:
  tag: "6px"
  r-s: "10px"
  r: "14px"
  sheet: "20px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "10px"
  md: "14px"
  lg: "16px"
  xl: "22px"
components:
  button-primary:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.lake-d}"
  button-ghost:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.cobalt}"
    rounded: "{rounded.pill}"
    height: "48px"
  button-ghost-hover:
    backgroundColor: "{colors.lake-l}"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.cobalt}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "44px"
  chip-selected:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.cobalt}"
  tile:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.r}"
    padding: "14px 16px"
  tile-ai:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.cobalt}"
    rounded: "{rounded.r}"
    padding: "14px 16px"
  panel:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.r}"
    padding: "18px 16px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.r-s}"
    padding: "10px 12px"
    height: "46px"
  tag-res:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.cobalt}"
    rounded: "{rounded.tag}"
    padding: "1px 7px"
---

# Design System: Trip Guatemala 2027

## Overview

**Creative North Star: "La carta del lago"**

El lago es el menú. Cada día se dibuja como una ruta de lancha entre pueblos sobre un mapa plano de Atitlán, y el resto de la app (dinero, guía, grupo) se apila debajo en hojas de papel blanco sobre un fondo de neblina. Es una carta náutica de bolsillo, no una revista de viajes: tintas planas sin degradados, un solo tipo de letra, números tabulares y una sola tinta de acento que siempre significa lo mismo.

La densidad es de herramienta: se usa con una mano, al aire libre y con poca señal. Cada respuesta debe estar a dos toques. El color no decora; nombra cosas. El cobalto es la concha de la app, el azul es agua, el verde basalto es tierra y volcán, y el amarillo de lancha marca la ruta, lo que está pasando ahora y la acción de preguntarle a la IA. Cada viajero tiene un color fijo que lo sigue por autos, gastos y votos.

Rechazo confirmado: la foto del lago a pantalla completa sobre tarjetas blancas, que es el patrón por defecto de las apps de viaje.

**Key Characteristics:**
- Mapa SVG plano del lago como primera vista, a todo el ancho, debajo de las pestañas de día.
- Tintas planas sin modular; profundidad por capas de tono, casi sin sombras.
- Archivo en todos los roles, con peso 800 para títulos y cifras, y números tabulares en todo el cuerpo.
- Amarillo de lancha reservado para ruta, elemento actual e IA.
- Un punto de color por persona, siempre el mismo.
- Formas redondeadas y de píldora; objetivos táctiles de 44 px o más.

## Colors

Paleta de carta náutica: tres tintas de geografía (agua, tierra, concha), un fondo de neblina, papel blanco y un único acento amarillo.

### Primary
- **Cobalto profundo del lago** (cobalt): la concha. Barra superior, botón primario, títulos de panel, cifras grandes y el número dentro de cada parada del mapa. Es también el color del texto sobre amarillo.
- **Cobalto de concha claro** (cobalt-2): fondo del chip de tasa de cambio dentro de la barra cobalto; solo vive sobre cobalto.

### Secondary
- **Azul de lago** (lake): el agua del mapa, enlaces, horas de la línea de tiempo, resultado del conversor, viñetas y el borde de foco de los campos.
- **Azul de lago hondo** (lake-d): hover de todo lo que es cobalto o azul; mantiene contraste AA con texto blanco.
- **Agua clara** (lake-l): hover de superficies blancas o de neblina (mosaicos, chips, botón fantasma) y el halo de foco de los campos.

### Tertiary
- **Amarillo de lancha** (sun): la ruta de lancha punteada, la parada actual, la pestaña de día seleccionada (borde inferior), el mosaico y el botón de IA, etiquetas de «reservado», contadores, selección de texto y el anillo de foco global.
- **Amarillo tostado** (sun-d): la versión legible del amarillo cuando es texto sobre fondo claro (nivel de precio en la guía).

### Neutral
- **Basalto** (basalt): la tierra del mapa y el fondo del contenedor del mapa.
- **Basalto hondo** (basalt-d): siluetas de los volcanes.
- **Neblina** (mist): fondo de la página, botón fantasma, fondo de campos del conversor, chips seleccionados, segmentos y barras de votación.
- **Papel** (paper): paneles, mosaicos, pestañas de día, barra de pestañas y hojas.
- **Tinta** (ink): texto de cuerpo.
- **Gris de lago** (muted): texto secundario, etiquetas de campo, pestañas inactivas.
- **Línea** (line): divisores de 1 px entre filas y bordes de chips y campos.
- **Advertencia** (warn) y **Confirmado** (ok): estados. warn para errores, «Dato no disponible» con alerta y voto «no»; ok para confirmaciones y voto «sí». Sus fondos de etiqueta son tintes claros del mismo tono.

### Colores de viajero
Cada persona tiene un color fijo definido en `data.js` (`PEOPLE[].color`), que entra al CSS por la variable local `--c`. Se usa en el punto antes del nombre, el avatar y la marca de voto. No son tokens del sistema: son datos.

### Named Rules
**La Regla de la Lancha Amarilla.** El amarillo (sun) solo significa tres cosas: la ruta, lo actual y la IA. Nada más se pinta de amarillo, y ningún otro color hace esos tres trabajos.

**La Regla de la Geografía.** En el mapa, azul es agua, verde es tierra y verde hondo es volcán. Ningún otro elemento de la app toma basalt o basalt-d.

**La Regla de un Color por Persona.** El color de un viajero es suyo en toda la app; nunca se reutiliza para otro significado ni se reemplaza por un color de rol.

## Typography

**Display Font:** Archivo (con system-ui, sans-serif)
**Body Font:** Archivo (con system-ui, sans-serif)

**Character:** Un solo grotesco, autoalojado (pesos 400 a 800), que hace todo el trabajo con peso y tamaño. Los números tabulares (`font-variant-numeric: tabular-nums` en el body) alinean precios, horas y totales como en una tabla de tarifas.

### Hierarchy
- **Display** (800, 2.4rem, interletrado -0.03em): solo cifras protagonistas, como el resultado del conversor. Las cifras de mosaico usan 1.6rem con el mismo peso.
- **Headline** (800, 1.5rem, 1.15): título de cada vista. El título de la barra superior va a 1.35rem.
- **Title** (800, 1.1 a 1.3rem, 1.15): títulos de panel y de hoja, siempre en cobalto. El título del día sube a 1.3rem.
- **Body** (400, 16px, 1.5): texto corrido. Los nombres de evento van en 600; las notas en 0.85 a 0.95rem en gris de lago.
- **Label** (700, 0.85rem): etiquetas de campo, chips y pestañas. La barra de pestañas usa 0.74rem; el nombre del día en las pestañas de día va en mayúsculas a 0.78rem con interletrado 0.04em, encima del número del día.

### Named Rules
**La Regla de las Cifras Pesadas.** Todo número que responde una pregunta (cuánto, cuándo, cuántos días) va en 800 y en cobalto o azul de lago. El texto que lo explica va debajo, más pequeño y en gris.

**La Regla de una Sola Voz.** Archivo y nada más. Sin segunda familia de display, sin monoespaciada.

## Layout

Columna única centrada de 720 px como máximo con 16 px de margen lateral. La barra superior es sticky; la barra de pestañas inferior es fija (64 px más el área segura) y el body deja ese espacio abajo. En la primera vista el orden es fijo: barra cobalto, pestañas de día en cuatro columnas iguales, mapa del lago a todo el ancho (máximo 52vh), y debajo los mosaicos en una cuadrícula de dos columnas con el mosaico de IA a todo el ancho.

El ritmo vertical es corto y regular: 14 px entre paneles y mosaicos, 10 px de separación en cuadrículas, filas de lista con 8 a 12 px de relleno separadas por una línea de 1 px. Las listas largas son filas divididas dentro de un panel, nunca tarjetas sueltas. A partir de 760 px la barra de pestañas se centra con columnas de 96 px y las hojas pasan de cajón inferior a diálogo centrado. Por debajo de 360 px las cuadrículas de dos columnas se apilan.

## Elevation & Depth

Sistema plano. La profundidad sale de capas de tono: papel blanco sobre neblina, y neblina o agua clara como estado dentro del papel. Las hojas se separan del fondo con un velo cobalto translúcido, no con sombra.

### Shadow Vocabulary
- **Botón flotante de IA** (`box-shadow: 0 3px 10px rgba(14, 58, 92, .25)`): solo el círculo amarillo de IA que sobresale de la barra de pestañas.
- **Halo de foco de campo** (`box-shadow: 0 0 0 3px var(--lake-l)`): anillo de foco de inputs, selects y textareas.

### Named Rules
**La Regla del Papel Plano.** Paneles, mosaicos y chips no llevan sombra. Si algo necesita separarse, cambia de tono.

## Shapes

Esquinas suaves y amables. Paneles y mosaicos con 14 px; campos y filas seleccionadas con 10 px; etiquetas con 6 px; hojas con 20 px arriba (y en las cuatro esquinas en escritorio). Todo lo que se toca y no es un bloque (botones, chips, segmentos, saltos de guía, contadores) es una píldora completa. Los marcadores de viajero y las paradas del mapa son círculos. Los bordes son finos (1 a 1.5 px) y solo aparecen en chips, campos y divisores; la selección se marca con un borde de 3 px (pestaña de día en amarillo) o cambiando el borde a cobalto.

## Components

### Buttons
Píldoras firmes con peso 800 que se encogen un poco al tocarlas.
- **Shape:** píldora completa (999px), alto mínimo 48 px.
- **Primary:** fondo cobalto, texto blanco, 0 18px de relleno.
- **Hover / Focus:** el fondo pasa a lake-d en 0.2 s; al presionar, `scale(.97)`. El foco es el anillo amarillo global de 3 px con 2 px de separación.
- **Ghost:** fondo neblina y texto cobalto, a todo el ancho; hover en agua clara.
- **Llamar:** variante primaria de 44 px con icono de teléfono o chat.
- **Icono:** círculo de 44 px en neblina. El botón de intercambio del conversor es el único con fondo cobalto e icono amarillo (52 px).

### Chips
- **Style:** píldoras de 44 px con borde de 1.5 px en línea y fondo papel (selección de persona, chips de división de gasto, montos rápidos del conversor). Las píldoras informativas van en neblina sin borde.
- **State:** hover pasa el borde a azul de lago; seleccionado pasa el borde a cobalto y el fondo a neblina.

### Cards / Containers
- **Corner Style:** 14 px.
- **Background:** papel sobre neblina.
- **Shadow Strategy:** ninguna (ver La Regla del Papel Plano).
- **Border:** ninguno; las filas internas se dividen con línea de 1 px.
- **Internal Padding:** 18px 16px en paneles; 14px 16px en mosaicos.

### Inputs / Fields
- **Style:** fondo papel, borde de 1.5 px en línea, radio 10 px, alto mínimo 46 px. Etiqueta encima en 700, 0.85rem, gris de lago.
- **Focus:** borde azul de lago más halo de 3 px en agua clara.
- **Error / Disabled:** mensajes de error en warn, 600, 0.9rem; confirmación en ok.

### Navigation
- **Barra superior:** cobalto, título en 800 color neblina, subtítulo con la cuenta regresiva resaltada en amarillo, chip de tasa a la derecha.
- **Pestañas de día:** cuatro columnas sobre papel; nombre del día pequeño en mayúsculas y número grande en cobalto. La seleccionada lleva borde inferior amarillo de 3 px y fondo crema.
- **Barra de pestañas inferior:** papel con línea superior, iconos de trazo de 22 px y etiqueta de 0.74rem en gris; la activa pasa a cobalto con trazo más grueso (2.3). La IA es un círculo amarillo de 42 px que sobresale 18 px por encima de la barra.

### Mapa del lago (componente firma)
SVG plano de 400 × 340: tierra basalto, agua en azul de lago con una orilla más clara de 10 px, volcanes en basalto hondo con su nombre en verde grisáceo. El tramo en carro entra por el norte como línea punteada de neblina con flecha. La ruta de lancha del día es una curva amarilla punteada (7 6) que avanza en un bucle de 1.2 s. El tamaño de cada parada dice su importancia: donde se duerme (base) es la más grande (radio 10), una parada del día 8, un pueblo sin visita 5; las paradas del día llevan su número de orden en cobalto dentro de un círculo amarillo con borde blanco. Las paradas son botones con foco de teclado.

### Mosaico de IA
Mosaico amarillo a todo el ancho con icono de 30 px, título en 800 y subtítulo en marrón tostado. Es la única superficie grande en amarillo y siempre lleva a «Preguntarle a la IA».

## Do's and Don'ts

### Do:
- **Do** usar los tokens de `:root` en `styles.css` para todo color nuevo; si falta un tono, agrégalo ahí con nombre.
- **Do** mantener el amarillo de lancha (sun) solo para la ruta, lo actual y la IA (La Regla de la Lancha Amarilla).
- **Do** usar sun-d cuando el amarillo tenga que ser texto sobre fondo claro.
- **Do** separar superficies por tono (papel sobre neblina) y filas con una línea de 1 px.
- **Do** dar a todo lo tocable al menos 44 px de alto.
- **Do** mostrar cifras en Archivo 800 con números tabulares.
- **Do** pintar a cada viajero siempre con su color de `PEOPLE`.
- **Do** desactivar animaciones y transiciones con `prefers-reduced-motion`, como ya hace la hoja de estilos.

### Don't:
- **Don't** poner una foto del lago a pantalla completa como cabecera sobre tarjetas blancas.
- **Don't** usar degradados ni tintas moduladas; el mapa y la interfaz son de tinta plana.
- **Don't** agregar sombras a paneles, mosaicos o chips; la única sombra decorativa es la del botón flotante de IA.
- **Don't** introducir una segunda familia tipográfica.
- **Don't** usar basalto ni basalto hondo fuera del mapa.
- **Don't** usar texto amarillo (sun) sobre papel o neblina: no tiene contraste.
