'use strict';
const ejemplos = {
1:['Antes de programar una tienda en línea, se define que el cliente pagará con tarjeta (análisis) y que el pago irá por una API externa (diseño).',
'App de domicilios: se planea, se diseña, se programa, se prueba, se publica y luego se corrige con las reseñas de los usuarios.',
'Portal universitario: el analista define matrículas, UX diseña pantallas, desarrolladores programan, QA prueba y DevOps publica.',
'Entrevistar a 5 estudiantes, encuestar a 200 con Google Forms y observar cómo usan la plataforma actual.',
'Funcional: "El usuario restablece su contraseña por correo". No funcional: "La página carga en menos de 2 segundos".',
'Cascada para un sistema bancario con normas estrictas; Scrum para una startup que ajusta su app cada 2 semanas; Kanban para soporte técnico.',
'Caso "Comprar producto": actor Cliente; flujo: elegir, añadir al carrito, pagar; alterno: pago rechazado.',
'Forms para encuestar, tablero Trello (Por hacer / Haciendo / Hecho) y Jira para historias de usuario y sprints.'],
2:['Caso "Reservar cita": precondición usuario autenticado; postcondición cita confirmada y correo enviado.',
'Diagrama de clases con Usuario, Pedido y Producto; diagrama de secuencia de cómo el login consulta la base de datos.',
'Un boceto en papel del login y luego un prototipo clicable en Figma o Draw.io para validarlo con usuarios.',
'Tres capas: React (presentación), API en Node (lógica), MySQL (datos). MVC: Laravel, Django o Spring Boot.',
'Un colegio con 2 programadores elige un monolito MVC; una app con millones de usuarios evalúa microservicios.',
'En MySQL Workbench se dibuja el modelo entidad-relación y se genera el script SQL; en Draw.io se hacen los UML.'],
3:['Texto alternativo en imágenes, contraste mínimo 4.5:1 y navegación completa con teclado.',
'Bootstrap con col-12 col-md-6 col-lg-4: las tarjetas pasan de 1 a 3 columnas según la pantalla.',
'Dashboard: KPIs y gráficas; e-commerce: filtros, carrito y checkout; portal educativo: cursos y progreso.',
'Caso "Matricularse": Login, Catálogo, Selección, Confirmación; se prototipa como 4 pantallas conectadas.'],
4:['Cronograma de 12 semanas con hitos: análisis, diseño, desarrollo, pruebas y despliegue.',
'Objetivo: tienda en línea en 3 meses; alcance: catálogo y pagos; fuera de alcance: app móvil.',
'Backlog de 30 historias; en Sprint Planning se eligen 8 para un sprint de 2 semanas.',
'Product Owner prioriza, Scrum Master quita bloqueos, 2 front-end, 2 back-end, 1 QA y 1 DevOps.',
'Jira para sprints, GitLab para repositorio y CI/CD, Slack con un canal por proyecto, Asana para tareas de negocio.']
};
// Cada tema: [título, qué es, por qué importa a futuro (2027+)]
const modulos = [
{n:1,titulo:'Introducción al análisis y diseño de soluciones web',tools:'Google Forms, Trello, Jira',temas:[
['Conceptos esenciales del análisis y diseño de software','El análisis define QUÉ debe hacer el sistema y el diseño CÓMO lo hará: requisitos, modelos, componentes y decisiones técnicas antes de programar.','Con asistentes de IA generando código, el valor del ingeniero se desplaza a entender problemas y diseñar bien. Un buen análisis evita que la IA construya rápido lo equivocado.'],
['Ciclo de vida del desarrollo de software (SDLC)','Conjunto de etapas por las que pasa un software: desde la idea hasta su retiro, incluyendo análisis, diseño, implementación, pruebas, despliegue y mantenimiento.','Los ciclos serán continuos (DevOps, CI/CD, observabilidad) y asistidos por IA: lanzar a diario será normal, y entender el ciclo permite gobernarlo con calidad y seguridad.'],
['Fases principales y roles','Análisis (analista de negocio), diseño (arquitecto, UX/UI), implementación (desarrolladores), pruebas (QA), despliegue (DevOps/SRE) y mantenimiento (soporte y equipo de producto).','Aparecen roles nuevos: ingeniero de prompts, AI product owner, DevSecOps y platform engineer. Conocer quién hace qué mejora la colaboración humano-IA.'],
['Técnicas de levantamiento de información','Entrevistas, encuestas y observación para descubrir necesidades reales de usuarios e interesados.','La analítica de comportamiento, las entrevistas transcritas con IA y las encuestas inteligentes darán más datos; la habilidad clave será interpretarlos con ética y privacidad.'],
['Requisitos funcionales y no funcionales','Funcionales: lo que el sistema hace (iniciar sesión, pagar). No funcionales: cómo lo hace (rendimiento, seguridad, accesibilidad, escalabilidad).','Los no funcionales dominarán: privacidad por diseño, IA responsable, sostenibilidad (green software) y cumplimiento normativo serán requisitos obligatorios.'],
['Enfoques tradicionales vs ágiles','Cascada (fases secuenciales) y espiral (iterativo guiado por riesgos) frente a Scrum (sprints, roles, eventos) y Kanban (flujo visual con límites de trabajo).','Los equipos híbridos con métricas DORA y flujo continuo serán el estándar; elegir bien el enfoque según riesgo y regulación marcará la diferencia.'],
['Casos de uso','Descripciones de cómo un actor (usuario o sistema) interactúa con la solución para lograr un objetivo, con flujo principal y alternos.','Sirven como base para generar pruebas, prototipos y código con IA; un caso de uso claro es el mejor prompt para un sistema.'],
['Herramientas: Google Forms, Trello y Jira','Forms recoge datos de usuarios; Trello organiza tareas con tableros Kanban; Jira gestiona backlog, sprints e incidencias.','Estas herramientas integran automatización e IA (resúmenes, priorización, tareas autogeneradas). Dominarlas hoy prepara para plataformas de gestión inteligentes.']]},
{n:2,titulo:'Modelado de datos y arquitecturas',tools:'Lucidchart, Draw.io, MySQL Workbench',temas:[
['Formulación y análisis de casos de uso','Redactar actores, precondiciones, flujo principal, excepciones y postcondiciones para cada funcionalidad.','Casos bien escritos permiten trazabilidad automática entre requisitos, pruebas y código, clave en proyectos auditados y asistidos por IA.'],
['Diagramas: grafos y UML (casos de uso, clases, secuencia)','Los grafos modelan nodos y relaciones; UML incluye casos de uso (qué), clases (estructura) y secuencia (interacción en el tiempo).','Modelar como código (Mermaid, PlantUML) y generar diagramas con IA será habitual; los grafos además sustentan bases de datos de grafos y sistemas de recomendación.'],
['Mockups y prototipos de interfaces','Bocetos de baja y alta fidelidad que muestran cómo se verá y funcionará la interfaz antes de construirla.','Del prototipo se pasará a código casi en automático (design-to-code); validar con usuarios temprano ahorra costos enormes.'],
['Arquitecturas: cliente-servidor, tres capas y MVC','Cliente-servidor separa interfaz y servicios; tres capas divide presentación, lógica y datos; MVC separa Modelo, Vista y Controlador.','Evolucionan hacia microservicios, serverless, edge computing y APIs; entender las bases permite adoptar arquitecturas modernas sin caos.'],
['Criterios para elegir la arquitectura','Se evalúan escalabilidad, seguridad, costo, tiempo, tamaño del equipo, mantenibilidad y rendimiento.','Se sumarán la huella de carbono, la latencia en el borde y la integración de modelos de IA como criterios de decisión.'],
['Herramientas: Lucidchart, Draw.io, MySQL Workbench','Plataformas para diagramar y para modelar bases de datos relacionales con diagramas entidad-relación.','Incorporan colaboración en tiempo real y generación asistida; el modelado de datos seguirá siendo la base de toda solución inteligente.']]},
{n:3,titulo:'Diseño de interfaces de usuario',tools:'Figma, Bootstrap, Material Design',temas:[
['Usabilidad y accesibilidad (WCAG)','Usabilidad: facilidad de uso. WCAG: pautas internacionales con principios perceptible, operable, comprensible y robusto (POUR).','La accesibilidad será obligación legal en más países; el diseño inclusivo amplía mercado y mejora la experiencia de todos, incluidas interfaces por voz.'],
['Diseño responsivo','Adaptar la interfaz a móviles, tabletas, escritorios y pantallas plegables con rejillas fluidas, media queries y frameworks como Bootstrap y Material Design.','Aparecen nuevos formatos (plegables, wearables, realidad extendida); CSS moderno (container queries, grid) prepara interfaces para cualquier pantalla.'],
['Patrones de diseño: dashboards, e-commerce y portales educativos','Soluciones probadas: tarjetas de KPI y filtros en dashboards; carrito y checkout en tiendas; rutas de aprendizaje en portales educativos.','Las interfaces serán adaptativas y personalizadas por IA, con asistentes conversacionales integrados; los patrones aseguran coherencia y confianza.'],
['Flujos de navegación y prototipos desde casos de uso','Mapear cada caso de uso a pantallas y transiciones para que el recorrido del usuario sea claro y sin fricción.','Con analítica y pruebas A/B automatizadas, los flujos se optimizarán de forma continua; partir de casos de uso mantiene el diseño alineado al negocio.']]},
{n:4,titulo:'Planificación y gestión de proyectos web',tools:'Jira, Asana, GitLab, Slack',temas:[
['Planificación de proyectos web','Organizar tiempo, costos, riesgos y recursos para entregar valor de forma predecible.','La IA estimará esfuerzos y detectará riesgos con datos históricos, pero la decisión estratégica seguirá siendo humana.'],
['Objetivos, alcance y entregables','Objetivos SMART, límites de lo que se hará (y no) y productos concretos a entregar.','Un alcance claro evita el scope creep, más peligroso cuando generar funciones es instantáneo con IA.'],
['Metodologías ágiles: Scrum','Product Backlog priorizado, Sprint Planning, Daily, Review y Retrospectiva; roles Product Owner, Scrum Master y Developers.','El trabajo remoto y global exige agilidad asincrónica, métricas de flujo y automatización de ceremonias.'],
['Roles y recursos en equipos','Asignar responsabilidades, habilidades y capacidad a cada integrante del equipo.','Los equipos serán humano + agentes de IA; gestionar carga, confianza y aprendizaje continuo será clave.'],
['Herramientas: Jira, Asana, GitLab, Slack','Jira y Asana gestionan tareas; GitLab, código y pipelines CI/CD; Slack, la comunicación del equipo.','Se integrarán en ecosistemas con automatización y agentes que crean tareas, revisan código y resumen conversaciones.']]}
];

const $ = s => document.querySelector(s);
const cont = $('#modules');
const total = modulos.reduce((a, m) => a + m.temas.length, 0);
$('#stats').innerHTML = `<div><b>${modulos.length}</b>Unidades</div><div><b>${total}</b>Temas</div><div><b>2027+</b>Visión futura</div>`;

modulos.forEach(m => {
  const el = document.createElement('article');
  el.className = 'module';
  el.innerHTML = `<button class="mod-btn" aria-expanded="false"><span class="n">${m.n}</span><span>${m.titulo}<small>${m.temas.length} temas · ${m.tools}</small></span><span class="arrow">▾</span></button>
  <div class="mod-body"><div class="inner"><p class="tools-used">🛠 <b>Herramientas:</b> ${m.tools}</p>${m.temas.map((t, i) => `<div class="topic" data-k="${(t[0] + t[1]).toLowerCase()}"><button class="t-btn">📘 ${t[0]}</button><div class="t-body"><p><b>¿Qué es?</b> ${t[1]}</p><p class="future"><b>🚀 Por qué importa a futuro:</b> ${t[2]}</p><p class="ex"><b>💡 Ejemplo práctico:</b> ${ejemplos[m.n][i]}</p></div></div>`).join('')}</div></div>`;
  cont.appendChild(el);
});

const fit = b => b.style.maxHeight = b.parentElement.classList.contains('open') || b.parentElement.classList.contains('topic') && b.parentElement.classList.contains('open') ? b.scrollHeight + 'px' : '0';
function toggle(box, open) {
  const body = box.querySelector(':scope > .mod-body, :scope > .t-body');
  box.classList.toggle('open', open);
  body.style.maxHeight = open ? body.scrollHeight + 'px' : '0';
  const p = box.closest('.module');
  if (box.classList.contains('topic') && open) { const mb = p.querySelector('.mod-body'); mb.style.maxHeight = 'none'; }
}
cont.addEventListener('click', e => {
  const t = e.target.closest('.t-btn'), m = e.target.closest('.mod-btn');
  if (t) { const b = t.parentElement; toggle(b, !b.classList.contains('open')); }
  else if (m) { const b = m.parentElement; const o = !b.classList.contains('open'); toggle(b, o); m.setAttribute('aria-expanded', o); if (o) b.querySelector('.mod-body').style.maxHeight = 'none'; }
});
$('#expandAll').onclick = () => document.querySelectorAll('.module,.topic').forEach(b => { toggle(b, true); if (b.classList.contains('module')) b.querySelector('.mod-body').style.maxHeight = 'none'; });
$('#collapseAll').onclick = () => document.querySelectorAll('.topic,.module').forEach(b => { b.querySelector('.mod-body,.t-body').style.maxHeight = '0'; b.classList.remove('open'); });

$('#search').addEventListener('input', e => {
  const q = e.target.value.toLowerCase().trim(); let hits = 0;
  document.querySelectorAll('.topic').forEach(t => { const ok = !q || t.dataset.k.includes(q); t.hidden = !ok; if (ok) hits++; });
  document.querySelectorAll('.module').forEach(m => {
    const vis = [...m.querySelectorAll('.topic')].some(t => !t.hidden);
    m.hidden = !vis;
    if (q && vis) { m.classList.add('open'); m.querySelector('.mod-body').style.maxHeight = 'none'; }
  });
  $('#empty').hidden = hits > 0;
});

$('#themeBtn').onclick = () => { const d = document.documentElement; d.dataset.theme = d.dataset.theme === 'dark' ? '' : 'dark'; };
const topBtn = $('#topBtn');
addEventListener('scroll', () => {
  const h = document.documentElement, p = h.scrollTop / (h.scrollHeight - h.clientHeight) * 100;
  $('#progress').style.width = p + '%';
  topBtn.classList.toggle('show', h.scrollTop > 400);
});
topBtn.onclick = () => scrollTo({ top: 0 });
