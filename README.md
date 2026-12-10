# Laboratorio Virtual de Arquitectura del Computador

Proyecto final de **IS-102 Arquitectura del Computador** (ULEAM · Carrera de Software).
Es una aplicación web interactiva en un solo archivo (`index.html`) que permite explorar, simular y poner a prueba los componentes del computador, su arquitectura y la capa del sistema operativo.

## Enlaces

- Sitio publicado en GitHub Pages: https://themizzu0-web.github.io/laboratorio-virtual-arquitectura-computador/
- Publicado desde Google AI Studio: https://lab-arquitectura-is102.ai.studio/

## Pilares

| Pilar | Unidad | Módulos |
|---|---|---|
| 1 · Evolución | 1.1–1.3 | Explorador de generaciones en 3D con historia ampliada (creadores, máquinas, datos y curiosidades) · Von Neumann vs. Harvard |
| 2 · Numeración y medidas | 1.4 | Conversor de bases con procedimiento · Almacenamiento (base 1024) vs. transmisión (base 1000) · Laboratorio booleano |
| 3 · Placa, buses y E/S | 2.1, 2.2, 2.6 | Anatomía de la placa base · Ensamblador y validador de hardware por perfil · Simulador de buses |
| 4 · CPU y memoria | 2.3, 2.4 | Ciclo Fetch–Decode–Execute–Store · Procesadores y nomenclatura · Latencia real de memoria · Dirección efectiva |
| 5 · Almacenamiento y respaldo | 2.5, 4 | HDD vs. SSD · Auditor de la regla 3-2-1-1-0 · Crisis Lab (diagnóstico) · Mantenimiento de discos |
| 6 · Sistema operativo | 3 | Capas y llamadas al sistema · Procesos y memoria virtual · SO y sistema de archivos por escenario · Arranque BIOS/UEFI |

## Cómo usarlo

- **En línea:** se publica en GitHub Pages en cada `push` a `main`.
- **Local, para desarrollo:** `npm install` y `npm run dev` (Vite sirve `public/three.min.js` y las imágenes).
- **Archivo de entrega autónomo:** `node scripts/empaquetar.mjs` genera `entrega/index.html`, que incrusta three.js y las imágenes y funciona con doble clic, sin servidor ni conexión.

## Estructura

```
index.html              ← todo el laboratorio (HTML + CSS + JS)
public/three.min.js     ← motor 3D de los modelos de cada generación
src/assets/images/      ← ilustraciones Von Neumann / Harvard
scripts/empaquetar.mjs  ← genera el index.html autónomo de entrega
```

## Referencias

Sílabo IS-102 (ULEAM 2026). Rocabado & Arias (2016), Martínez Amador (2012), Lindig Bos (2010), Salgado Mancera (2015).
