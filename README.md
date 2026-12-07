# 🌐 Análisis y Diseño de Soluciones Web

Página web dinámica y responsive con 4 unidades desplegables: conceptos, importancia a futuro (2027+) y herramientas de cada tema.

**Docente:** Ing. de Software Andrés Felipe Osorio Quintero
**Cursos completos:** [YouTube @TecnicosUdeCaldas](https://www.youtube.com/@TecnicosUdeCaldas)

## 🛠️ Tecnologías

Creada con **HTML5, CSS3 y JavaScript** puro, sin frameworks ni librerías.

| Archivo | Función |
|---|---|
| `index.html` | Estructura y contenedores |
| `styles.css` | Diseño plateado, azul y blanco, responsive, modo oscuro |
| `script.js` | Contenido de unidades y toda la interactividad |

## 🏷️ HTML

- Estructura semántica: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- Metadatos: `<meta charset>`, `<meta name="viewport">`, `<meta name="description">`, `<title>`
- Elementos: `<h1>`, `<p>`, `<span>`, `<strong>`, `<a>`, `<button>`, `<input type="search">`, `<div>`, `<small>`, `<b>`
- Enlaces: `<link rel="stylesheet">`, `<script src>`, `target="_blank"`, `rel="noopener"`
- Accesibilidad: `lang="es"`, `aria-label`, `aria-expanded`, atributo `hidden`, `data-*`

## 🎨 CSS

- **Variables:** `:root{--blue, --silver, --white...}` y tema oscuro con `[data-theme=dark]`
- **Selectores:** universal `*`, de clase, de id, de atributo, hijo directo `>`, pseudoelementos `::before` y `::after`, `:hover`, `:focus`, `.open`
- **Layout:** Flexbox y `display:grid`, `position: fixed/relative/absolute`
- **Efectos:** `linear-gradient`, `radial-gradient`, `repeating-linear-gradient`, `box-shadow`, `transition`, `transform`, `background-clip:text`
- **Funciones:** `clamp()`, `min`, `calc`, unidades `rem`, `vw`, `%`
- **Responsive:** `@media (max-width:600px)`, `scroll-behavior: smooth`

## ⚙️ JavaScript

- **Variables y constantes:** `const`, `let`, modo `'use strict'`
- **Estructuras de datos:** arreglo `modulos` de objetos con `n`, `titulo`, `tools` y `temas`
- **Métodos de arreglos:** `forEach`, `map`, `reduce`, `some`, `join`, spread `[...]`
- **DOM:** `querySelector`, `querySelectorAll`, `createElement`, `appendChild`, `classList.toggle`, `dataset`, `innerHTML`, `closest`
- **Eventos:** `click`, `input`, `scroll`, delegación de eventos con `addEventListener`
- **Otros:** template literals, funciones flecha, operador ternario, `scrollTo`

## ✨ Funcionalidades

- Cada unidad es un botón desplegable con sus temas también desplegables
- Buscador en tiempo real, expandir y contraer todo
- Barra de progreso de lectura y botón de volver arriba
- Modo claro y oscuro
- Diseño responsive para móvil, tablet y escritorio

## 📚 Unidades

1. Introducción al análisis y diseño de soluciones web
2. Modelado de datos y arquitecturas
3. Diseño de interfaces de usuario
4. Planificación y gestión de proyectos web

---
Hecho con 💙 por **Andrés Felipe Osorio Quintero**
