# Auditoría de diseño visual

Laboratorio Virtual de Arquitectura del Computador · IS-102 · ULEAM
Fecha: 11 de diciembre de 2026 · Versión revisada: commit 4f209d2

Este documento anota lo que se midió en la página. Ninguno de estos cambios está aplicado todavía.

**Cómo se midió.** Con scripts en el navegador se recorrieron los 7 pilares y sus 26 paneles (24 módulos y 2 del Inicio), a 1024 px (computadora) y a 375 px (celular). Para cada panel se contaron:

- tamaños de letra distintos;
- pesos de letra;
- cajas con borde y radios de esquina;
- estilos de botón;
- altura del encabezado;
- controles pequeños para el dedo;
- largo de línea.

El contraste se calculó con la fórmula WCAG.

---

## 1. Resumen

El laboratorio tiene buen contenido y una estética reconocible: fondo morado oscuro, títulos en serif (Fraunces) y acentos cálidos. El problema principal es la **jerarquía visual**: casi todo pesa lo mismo, y el ojo no sabe qué mirar primero.

Los cinco hallazgos más importantes:

1. **El encabezado ocupa demasiado.** En el celular, el contenido empieza en el píxel 352 de 812: el 43 % de la primera pantalla es título y navegación.
2. **Hay demasiados tamaños de letra:** entre 6 y 17 por panel, con una mediana de 12. La mayoría caen entre 12,5 y 16 px y no se distinguen entre sí.
3. **El resultado no destaca.** En el conversor, `0xCA` mide 17,6 px y el texto normal 14,4 px.
4. **Hay exceso de bordes:** de 5 a 217 cajas con borde por panel y hasta 7 radios de esquina distintos.
5. **Hay demasiados colores sueltos:** 175 colores hexadecimales distintos y 447 colores `rgba()` escritos a mano, frente a 13 variables de color.

---

## 2. Hallazgos en detalle

### 2.1 Encabezado y navegación

| Dato | Computadora (1024 px) | Celular (375 px) |
|---|---|---|
| Inicio del contenido del módulo | 342–420 px | 352 px (43 % de la pantalla) |
| Capas de navegación antes del contenido | 3 | 3 |

- **El título del sitio compite con el tema.** "Laboratorio Virtual de Arquitectura del Computador" mide unos 40 px en serif y se repite en todos los pilares. El título del módulo ("Conversor de bases numéricas") mide 24,8 px. La jerarquía está invertida: lo que nunca cambia es lo más grande.
- **El pilar se elige dos veces.** Hay un selector desplegable ("Pilar 4 · CPU y memoria") y debajo una fila de puntos (⌂ 1 2 3 4 5 6). Hacen lo mismo y ocupan dos filas.
- **Pestañas de módulo:**
  - En computadora se parten en dos filas cuando no caben (Pilar 2: "Práctica: mini reto" baja sola a una segunda fila). Las líneas que unen las pestañas se cortan en el salto.
  - En celular hacen scroll horizontal, pero no se nota que hay más pestañas a la izquierda o a la derecha.
- **La altura del encabezado cambia según el pilar** (342, 369, 393 o 420 px), porque la descripción del pilar tiene largo distinto. Al cambiar de pilar, todo el contenido salta de posición.

### 2.2 Tipografía

**Tamaños distintos por panel (computadora):**

| Pilar | Módulo | Tamaños | % de texto en negrita (≥600) |
|---|---|---|---|
| 0 | Mapa del computador | 11 | 70 % |
| 0 | Reto final | 6 | 36 % |
| 1 | Evolución | 13 | 44 % |
| 1 | Von Neumann vs. Harvard | 11 | 57 % |
| 2 | Conversor de bases | 13 | 52 % |
| 2 | Almacenamiento y transmisión | 12 | 48 % |
| 2 | Laboratorio booleano | 13 | 50 % |
| 2 | Práctica: mini reto | 9 | 67 % |
| 3 | Anatomía de la placa | 11 | 64 % |
| 3 | Ensamblador y validador | 13 | 55 % |
| 3 | Simulador de buses | 15 | 38 % |
| 3 | Puertos de E/S | 9 | 32 % |
| 4 | Ciclo de instrucción | 16 | 31 % |
| 4 | Procesadores | 12 | 54 % |
| 4 | Memoria | 11 | 45 % |
| 4 | Direcciones efectivas | **17** | 39 % |
| 5 | HDD vs. SSD | 12 | 44 % |
| 5 | Celdas NAND y desgaste | 14 | 44 % |
| 5 | Auditor 3-2-1-1-0 | 13 | 56 % |
| 5 | Crisis Lab | 9 | 67 % |
| 5 | Mantenimiento de disco | 13 | 43 % |
| 6 | Capas y syscall | 12 | 42 % |
| 6 | Procesos y planificación | 12 | 57 % |
| 6 | Memoria virtual | 14 | 58 % |
| 6 | SO y archivos por escenario | 12 | 56 % |
| 6 | Firmware y arranque | 14 | 49 % |

- **Escala sin saltos claros.** En el Conversor, los tamaños usados son 10,24 · 12,27 · 12,48 · 12,8 · 13,6 · 13,76 · 14 · 14,4 · 14,72 · 14,88 · 15,2 · 16 · 17,6 · 18,4 · 24,8 px. Son 9 tamaños en solo 3,5 px de diferencia, imposibles de distinguir a simple vista.
- **Los subtítulos casi no se diferencian.** "Piénsalo así" (h4) mide 15,2 px contra 14,4 px del texto: un 5 % más.
- **Hay demasiada negrita.** En el Conversor, 99 de 128 textos van en peso 500 o 600 y solo 19 en peso normal. Cuando casi todo está resaltado, nada resalta.
- **Hay demasiadas palabras resaltadas en un párrafo.** En Memoria, un solo párrafo tiene "RAM", "DDR5-6000 CL30", "6000", "MT/s", "dos datos por cada ciclo de reloj" y "CL". Unas van en color, otras en negrita y otras subrayadas por el glosario.
- **La tarjeta "En 30 segundos" va toda en seminegrita.** Se lee como un bloque pesado y no como una idea rápida.
- **Líneas demasiado largas.** En computadora hay párrafos de hasta 116 caracteres por línea. Lo cómodo para leer es entre 60 y 75.
- **Fuentes.** Se usan Manrope (texto), Fraunces (títulos) e IBM Plex Mono (datos), que es una buena combinación. Además aparecen Arial y `monospace` genérico en algunos elementos, como texto de respaldo dentro de diagramas SVG. Habría que unificarlos.
- **Etiquetas en mayúsculas:** de 3 a 10 por panel ("EN 30 SEGUNDOS", "DECIMAL (BASE 10)"…). En exceso se vuelven ruido.

### 2.3 Resultados de los simuladores

- **El resultado mide casi lo mismo que el texto.** En el Conversor, las cuatro salidas (decimal, binario, octal, hexadecimal) son cajas iguales con el número a 17,6 px.
- **No hay un resultado principal.** En los simuladores con varias salidas (Memoria, Buses, Procesos), todos los valores pesan lo mismo, y el estudiante no sabe cuál es "la respuesta".
- **La fórmula y el procedimiento** se ven al mismo nivel que los controles, así que cuesta seguir el orden: controles → resultado → por qué.

### 2.4 Bordes, superficies y esquinas

**Cajas con borde visibles por panel:**

| Módulo | Cajas con borde | Radios distintos | Estilos de botón |
|---|---|---|---|
| Laboratorio booleano | **217** | 5 | 8 |
| Direcciones efectivas | **115** | 6 | 7 |
| Celdas NAND y desgaste | 64 | 7 | 8 |
| Procesadores | 60 | 6 | 5 |
| Ciclo de instrucción | 54 | 6 | 9 |
| Memoria | 50 | 5 | **11** |
| Conversor de bases | 40 | 6 | 6 |
| Mantenimiento de disco | 40 | 7 | 8 |
| Reto final | 5 | 2 | 2 |

- **Cajas dentro de cajas.** Panel con borde → grupo de controles con borde → cada salida con borde → cada chip con borde. Todos tienen el mismo grosor y color de línea, así que nada se separa de nada.
- **Se usan 7 radios de esquina:** 2 · 10 · 12 · 14 px, 50 %, 999 px y algunos más. Con 2 o 3 bastaría (pequeño para chips y campos, mediano para tarjetas, pastilla para botones redondeados).
- **Hasta 11 estilos de botón en un panel (Memoria).** Tendrían que ser 3: principal, secundario y chip.
- **Degradados:** hay 15 elementos con degradado visibles a la vez. El degradado durazno → rosa → violeta pierde fuerza si aparece en todas partes.

### 2.5 Color

**Variables actuales:**
- fondo `--bg #0e0713`;
- texto `--text #eadce6`;
- texto tenue `--muted #a38ca0`;
- acentos `--rose-gold #f2c4ab`, `--rose #e48fa6`, `--peach #f7d3be` y `--violet #9b78d8`;
- degradado `--grad`.

Problemas encontrados:

- **175 colores hexadecimales distintos y 447 `rgba()` escritos a mano.** Los más repetidos fuera de las variables son:
  - `#c98ad8` (lila, 40 usos);
  - `#8ee0b0` (verde, 38);
  - `#e88a8a` (rojo, 28);
  - `#bff3d5` (verde claro, 15);
  - `#f5c2c2` (rosa claro, 14);
  - `#c8c8d4` (gris, 11).

  Por eso cambiar la paleta hoy obliga a tocar cientos de líneas.
- **La variable `--rose-gold` en realidad es un durazno claro (`#f2c4ab`).** El nombre y el color no coinciden con el oro rosa.
- **El acento está en todas partes.** El color cálido aparece en títulos, palabras clave, bordes activos, chips y resultados. Al estar en todo, deja de marcar lo importante.
- **El contraste está bien.** El texto principal tiene 15:1 sobre el fondo, el tenue 6,4:1, el durazno 12,5:1 y el rosa 8,3:1. Todos superan el mínimo de 4,5:1.

### 2.6 Celular (375 px)

| Módulo | Controles de menos de 40 px | Alto de la página |
|---|---|---|
| Laboratorio booleano | 137 de 155 | 4 614 px |
| Puertos de E/S | 10 de 13 | 3 479 px |
| Capas y syscall | 10 de 15 | 2 924 px |
| Firmware y arranque | 11 de 18 | 3 271 px |
| Memoria | 15 de 43 | **6 884 px** |
| Procesadores | 13 de 34 | 6 039 px |
| Direcciones efectivas | 9 de 71 | 5 736 px |
| Simulador de buses | 17 de 38 | 5 675 px |

- **Muchos de esos controles pequeños son palabras del glosario** dentro del texto (27 px de alto). Las normas de accesibilidad los aceptan porque van dentro de una frase, así que no es grave.
- **Sí son demasiado pequeños:**
  - el selector "Von Neumann / Harvard" (24 px);
  - las celdas de la tabla de verdad del Laboratorio booleano;
  - las unidades (GB, MB, TB) en Puertos de E/S y en Almacenamiento.

  Deberían medir 44 px de alto.
- **Páginas muy largas.** Memoria ocupa 6 884 px, unas 8,5 pantallas. Hay que hacer mucho scroll para pasar del control al resultado y de vuelta.
- **Contenido más ancho que la pantalla.** La página no se desborda, pero en 10 módulos hay elementos más anchos que la pantalla, como tablas y diagramas (Puertos de E/S: 64; Memoria: 38; Ensamblador: 31). Están dentro de contenedores con scroll horizontal, pero no se nota que se pueden deslizar.
- **La navegación duplicada (selector + puntos) pesa más en celular,** porque ocupa casi la mitad de la primera pantalla.

### 2.7 Lo que ya está bien (conservar)

- La combinación de fuentes: Fraunces + Manrope + IBM Plex Mono.
- Un solo mundo visual en los 7 pilares.
- La tarjeta "En 30 segundos" como idea.
- Sin saltos de diseño al cargar ni al navegar (CLS medido 0,000).
- Las animaciones se pueden interrumpir y respetan `prefers-reduced-motion`.
- Buen contraste de texto en general.
- La tabla de 4 pasos en "Von Neumann vs. Harvard" (Concepto → Paso a paso → Resultado → Practicar → Simulador): es el mejor ejemplo de orden en el sitio y conviene copiar ese patrón.

---

## 3. Paleta nueva propuesta

Basada en los cuatro colores elegidos. Cada color tiene **un solo trabajo**, y eso ordena la jerarquía.

| Color | Rol | Modo oscuro | Contraste sobre el fondo |
|---|---|---|---|
| **Ciruela eclipse** | Fondos y superficies | fondo `#140A19` · superficie `#241230` · superficie elevada `#2F1A3B` | — |
| **Seda titanio** | Texto, bordes y elementos neutros | texto `#E4E1EA` · tenue `#A9A3B5` · línea `rgba(228,225,234,0.12)` | 14,95 : 1 · 7,90 : 1 |
| **Oro rosa** | Lo que se toca: pestaña activa, botón principal, enlaces, foco | `#E9B5A2` | 10,67 : 1 |
| **Destello ámbar** | Solo lo protagonista: el resultado del simulador, la idea clave, el paso actual | `#F6B94E` | 11,01 : 1 |

Colores de estado, que se mantienen aparte:
- correcto `#8EE0B0` (12,36 : 1);
- error `#F09494` (8,62 : 1).

**Reglas de uso**
- **El ámbar es escaso:** como mucho uno o dos elementos por pantalla. Si aparece en todas partes, deja de funcionar.
- **El oro rosa indica que algo se puede tocar.** Si un elemento no es interactivo, no usa oro rosa.
- **La seda titanio reemplaza el texto rosado actual (`#eadce6`).** Un neutro frío hace que los acentos cálidos resalten más.
- **El degradado** durazno → rosa → violeta se reduce a dos usos: el botón principal y el indicador del pilar activo.
- **Desaparecen el violeta `#9b78d8` y el lila `#c98ad8`,** porque no están en la paleta. Los diagramas que los usan pasan a oro rosa o a seda titanio.
- **El color por pilar** que propuse antes se descarta: chocaría con una paleta de cuatro colores. Cada pilar se distingue por su número e icono.

**Modo proyector (claro), con la misma paleta invertida**

| Rol | Color | Contraste sobre `#F5F3F7` |
|---|---|---|
| Fondo (seda titanio clara) | `#F5F3F7` | — |
| Texto (ciruela) | `#24112C` | 15,98 : 1 |
| Texto tenue | `#5E5168` | 6,68 : 1 |
| Oro rosa oscuro (interactivo) | `#9E5B4C` | 4,70 : 1 |
| Ámbar oscuro (protagonista) | `#8A5300` | 5,74 : 1 |

---

## 4. Sistema de jerarquía propuesto

| Nivel | Qué es | Tamaño | Peso | Color |
|---|---|---|---|---|
| 1 · Protagonista | Resultado o respuesta del simulador | 40–56 px, IBM Plex Mono | 600 | Destello ámbar |
| 2 · Tema | Título del módulo | 32–36 px, Fraunces | 500 | Seda titanio |
| 3 · Sección | "Casillas de bits", "Procedimiento" | 20–22 px, Fraunces | 500 | Seda titanio |
| 4 · Texto | Explicaciones | 16 px, Manrope | 400 | Seda titanio |
| 5 · Etiqueta | Nombres de campos, ayudas | 13 px, Manrope | 500 | Seda titanio tenue |

- **Escala de 6 tamaños** (13 · 16 · 20 · 28 · 36 · 48 px) en lugar de 6 a 17 por panel.
- **Tres pesos:** 400 para leer, 600 para destacar dentro del texto y 600 en mono para los resultados.
- **Largo de línea de 68 caracteres como máximo** (`max-width: 68ch`).
- **Espacio entre bloques** con una escala de 8 px (8 · 16 · 24 · 32 · 48 · 64). Habrá más espacio encima de cada sección que debajo, para que el título quede pegado a lo que encabeza.

---

## 5. Cambios propuestos, por prioridad

| # | Cambio | Qué resuelve | Esfuerzo |
|---|---|---|---|
| 1 | Pasar todos los colores a variables y aplicar la paleta nueva | 175 colores sueltos, acento en todas partes | Alto (cientos de líneas) |
| 2 | Encabezado compacto: el título del sitio en una línea pequeña; el pilar en una sola barra (quitar el selector o los puntos); pestañas de módulo en una sola fila con indicador de "hay más" | 43 % de la pantalla del celular en navegación; jerarquía invertida | Medio |
| 3 | Escala tipográfica de 6 tamaños y 3 pesos; quitar la negrita general | De 6 a 17 tamaños por panel; 50–70 % del texto en negrita | Medio |
| 4 | Un resultado protagonista por simulador, en ámbar y de 40 a 56 px | El resultado no se distingue del texto | Medio (24 módulos) |
| 5 | Menos bordes: separar por superficie y espacio; 3 radios; 3 estilos de botón | Hasta 217 bordes, 7 radios y 11 estilos de botón | Medio |
| 6 | Modo proyector claro | Fondo oscuro lavado en un proyector | Bajo, una vez hecho el punto 1 |
| 7 | Controles a 44 px en celular (selector Von Neumann/Harvard, unidades, tabla de verdad) | Controles de 24 a 27 px | Bajo |
| 8 | Indicar el scroll horizontal (sombra en el borde) en tablas y diagramas anchos | 10 módulos con contenido ancho sin aviso | Bajo |
| 9 | Línea máxima de 68 caracteres | Líneas de hasta 116 caracteres | Bajo |
| 10 | Altura fija del encabezado entre pilares | El contenido salta al cambiar de pilar | Bajo |
| 11 | Menos resaltados por párrafo (uno o dos como máximo) | Párrafos con 5 o 6 palabras de colores | Medio (es contenido) |
| 12 | Portada más fuerte en Inicio | La primera impresión para el público | Medio |

**Orden recomendado**
1. Aplicar 1 + 3 + 4 en un solo módulo de muestra (Conversor de bases) y revisarlo en computadora y en celular.
2. Extender a los demás módulos.
3. Hacer 2, 5, 7, 8, 9 y 10.
4. Hacer 6 (modo proyector).
5. Hacer 11 y 12.

---

## 6. Límites de esta auditoría

- **El celular se probó emulado (375 px) en el navegador de la app,** no en un teléfono real.
- **El contraste se calculó con los colores de las variables y de la paleta nueva.** El script automático por elemento dio falsos positivos en botones con degradado y en opciones de select (ratio 1,0), así que no se usó.
- **La cuenta de "controles pequeños" incluye las palabras del glosario,** que son una excepción aceptada en accesibilidad.
- **No se probó con lector de pantalla.**
