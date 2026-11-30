/* Invitación Ateneo de Residencia TIC 2026 — IES N.º 9 Juana Azurduy
   Vanilla JS sin dependencias externas. Incluye respaldo offline completo. */
const RESPALDO = {
  evento: {
    nombre: "Ateneo de Residencia TIC 2026",
    fechaISO: "2026-12-04T13:15:00-03:00",
    fechaTexto: "Viernes 4 de diciembre de 2026",
    horaTexto: "De 13:15 a 17:00 hs",
    lugar: "IES N.º 9 «Juana Azurduy» — San Pedro de Jujuy",
    coordenadas: "-24.2452793, -64.8829498",
    mapsUrl: "https://maps.app.goo.gl/TCKmpJyM82p8ZZG89",
    landingUrl: "https://sebasrs79.github.io/tic-ies9/",
    mensajeWhatsapp: "¡Te invito al Ateneo de Residencia TIC 2026! Viernes 4 de diciembre, de 13:15 a 17:00 hs, en el IES N.º 9 «Juana Azurduy», San Pedro de Jujuy. Mirá la invitación completa: https://sebasrs79.github.io/invitacionateneo/"
  },
  cronograma: [
    {
      hora: "13:15 hs", tipo: "institucional", etiqueta: "Recepción",
      titulo: "Recepción y muestra de carpetas de campo",
      detalle: "Recepción de los participantes y muestra de las carpetas de campo correspondientes a las distintas instancias del trayecto de residencia."
    },
    {
      hora: "13:30 hs", tipo: "institucional", etiqueta: "Apertura",
      titulo: "Apertura del ateneo de Residencia",
      detalle: "Apertura del ateneo de Residencia y palabras de bienvenida."
    },
    {
      hora: "13:45 hs", tipo: "informe", etiqueta: "Informe 1",
      titulo: "Evaluar en la enseñanza de las TIC",
      detalle: "Criterios, instrumentos y retroalimentación en tres escuelas de Jujuy.",
      expositores: [
        { nombre: "Bruno Vega", foto: "assets/alumnos/bruno_vega.jpeg" },
        { nombre: "Abigail Diaz", foto: "assets/alumnos/abigail_diaz.jpeg" }
      ]
    },
    {
      hora: "14:00 hs", tipo: "informe", etiqueta: "Informe 2",
      titulo: "Sujetos de aprendizaje y contexto institucional",
      detalle: "Sujetos de aprendizaje y contexto institucional en la residencia de TIC.",
      expositores: [
        { nombre: "Claudio Rodriguez", foto: "assets/alumnos/claudio_rodriguez.jpeg" },
        { nombre: "Cristian Dominguez", foto: "assets/alumnos/cristian_dominguez.jpeg" }
      ]
    },
    {
      hora: "14:15 hs", tipo: "informe", etiqueta: "Informe 3",
      titulo: "El arte de enseñar",
      detalle: "Entre decisiones, desafíos y aprendizajes.",
      expositores: [
        { nombre: "Rocío Vázquez", foto: "assets/alumnos/rocio_vazquez.jpeg" },
        { nombre: "Sofía Cruz", foto: "assets/alumnos/sofia_cruz.jpeg" }
      ]
    },
    {
      hora: "14:30 hs", tipo: "informe", etiqueta: "Informe 4",
      titulo: "Estrategias didácticas para la enseñanza de las TICs",
      detalle: "Presentación del informe de estrategias didácticas aplicadas en la práctica.",
      expositores: [
        { nombre: "Maria Giron", foto: "assets/alumnos/maria_giron.jpeg" },
        { nombre: "Paola Nogales", foto: "assets/alumnos/Paola_Nogales.jpeg" }
      ]
    },
    {
      hora: "14:45 hs", tipo: "informe", etiqueta: "Informe 5",
      titulo: "Inclusión educativa y accesibilidad tecnológica",
      detalle: "Experiencias y abordajes inclusivos mediados por TIC en el aula.",
      expositores: [
        { nombre: "Lina Ruiz", foto: "assets/alumnos/Lina_Ruiz.jpeg" },
        { nombre: "Silvina Ruiz", foto: "assets/alumnos/silvina_ruiz.jpeg" }
      ]
    },
    {
      hora: "15:00 hs", tipo: "informe", etiqueta: "Informe 6",
      titulo: "Recursos didácticos de las TICs",
      detalle: "Selección, diseño e integración pedagógica de recursos digitales.",
      expositores: [
        { nombre: "Soledad Gutierrez", foto: "assets/alumnos/Soledad_Gutierrez.jpeg" }
      ]
    },
    {
      hora: "15:15 hs", tipo: "informe", etiqueta: "Informe 7",
      titulo: "Momentos de la clase en la enseñanza de las TICs",
      detalle: "Organización, dinámica y secuencia didáctica en las clases de TIC.",
      expositores: [
        { nombre: "Sebastián Saldías", foto: "assets/alumnos/sebastian_saldias.jpeg" },
        { nombre: "Adriana Miranda", foto: "assets/alumnos/adriana_miranda.jpeg" }
      ]
    },
    {
      hora: "15:30 hs", tipo: "informe", etiqueta: "Informe 8",
      titulo: "Vínculo pedagógico y construcción de la autoridad docente",
      detalle: "Reflexiones sobre el encuentro educativo y la autoridad pedagógica.",
      expositores: [
        { nombre: "Paola Vara", foto: "assets/alumnos/paola_vara.jpeg" },
        { nombre: "Amanda Condori", foto: "assets/alumnos/amanda_condori.jpeg" }
      ]
    },
    {
      hora: "15:45 hs", tipo: "informe", etiqueta: "Informe 9",
      titulo: "El rol docente en el formato de clase-taller",
      detalle: "Prácticas, acompañamiento y mediación en modalidad taller.",
      expositores: [
        { nombre: "Omar Paredes", foto: "assets/alumnos/omar_paredes.jpeg" },
        { nombre: "Anahí Cano", foto: "assets/alumnos/anahi_cano.jpeg" }
      ]
    },
    {
      hora: "16:00 a 16:20 hs", tipo: "institucional", etiqueta: "Reflexión",
      titulo: "Espacio de intercambio y reflexión colectiva",
      detalle: "Diálogo abierto sobre los aprendizajes y experiencias construidas durante el trayecto."
    },
    {
      hora: "16:20 a 17:00 hs", tipo: "institucional", etiqueta: "Cierre",
      titulo: "Palabras de cierre, presentes y brindis",
      detalle: "Palabras de cierre, entrega de presentes conmemorativos y brindis de camaradería."
    }
  ],
  carrusel: [
    { src: "assets/momentos/momento-01.jpg", alt: "Momento de la carrera 1" },
    { src: "assets/momentos/momento-02.jpg", alt: "Momento de la carrera 2" },
    { src: "assets/momentos/momento-03.jpg", alt: "Momento de la carrera 3" },
    { src: "assets/momentos/momento-04.jpg", alt: "Momento de la carrera 4" },
    { src: "assets/momentos/momento-05.jpg", alt: "Momento de la carrera 5" },
    { src: "assets/momentos/momento-06.jpg", alt: "Momento de la carrera 6" },
    { src: "assets/momentos/momento-07.jpg", alt: "Momento de la carrera 7" },
    { src: "assets/momentos/momento-08.jpg", alt: "Momento de la carrera 8" },
    { src: "assets/momentos/momento-09.jpg", alt: "Momento de la carrera 9" },
    { src: "assets/momentos/momento-10.jpg", alt: "Momento de la carrera 10" },
    { src: "assets/momentos/momento-11.jpg", alt: "Momento de la carrera 11" },
    { src: "assets/momentos/momento-12.jpg", alt: "Momento de la carrera 12" },
    { src: "assets/momentos/momento-13.jpg", alt: "Momento de la carrera 13" },
    { src: "assets/momentos/momento-14.jpg", alt: "Momento de la carrera 14" },
    { src: "assets/momentos/momento-15.jpg", alt: "Momento de la carrera 15" },
    { src: "assets/momentos/momento-16.jpg", alt: "Momento de la carrera 16" },
    { src: "assets/momentos/momento-17.jpg", alt: "Momento de la carrera 17" },
    { src: "assets/momentos/momento-18.jpg", alt: "Momento de la carrera 18" },
    { src: "assets/momentos/momento-19.jpg", alt: "Momento de la carrera 19" },
    { src: "assets/momentos/momento-20.jpg", alt: "Momento de la carrera 20" }
  ]
};

const el = id => document.getElementById(id);

async function cargarDatos() {
  try {
    const r = await fetch("data/datos.json");
    if (!r.ok) throw new Error("sin JSON");
    const j = await r.json();
    return { ...RESPALDO, ...j, evento: { ...RESPALDO.evento, ...(j.evento || {}) } };
  } catch {
    return RESPALDO;
  }
}

/* ---------- Toast feedback ---------- */
let toastTimer = null;
function mostrarToast(msg) {
  const t = el("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("visible"), 2600);
}

/* ---------- Menú móvil + Scroll progress + Timeline rail ---------- */
function iniciarNavegacionYScroll() {
  const btn = el("btn-menu");
  const nav = el("nav-menu");
  if (btn && nav) {
    btn.addEventListener("click", () => {
      const abierto = nav.classList.toggle("abierto");
      btn.classList.toggle("abierto", abierto);
      btn.setAttribute("aria-expanded", String(abierto));
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      nav.classList.remove("abierto");
      btn.classList.remove("abierto");
      btn.setAttribute("aria-expanded", "false");
    }));
  }

  const header = el("site-header");
  const bar = el("scroll-progress");
  const tlWrap = el("timeline-wrap");
  const tlFill = el("timeline-fill");

  function actualizarScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar && max > 0) bar.style.width = `${Math.min(100, (y / max) * 100)}%`;
    if (header) header.classList.toggle("scrolled", y > 24);

    if (tlWrap && tlFill) {
      const rect = tlWrap.getBoundingClientRect();
      const vh = window.innerHeight;
      const progreso = Math.max(0, Math.min(1, (vh * 0.65 - rect.top) / Math.max(1, rect.height)));
      tlFill.style.height = `${progreso * 100}%`;
    }
  }
  actualizarScroll();
  window.addEventListener("scroll", actualizarScroll, { passive: true });
  window.addEventListener("resize", actualizarScroll);
}

/* ---------- Red de circuitos interactiva en Hero ---------- */
function iniciarParticulas() {
  const canvas = el("particulas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W = 0, H = 0, pts = [];
  const mouse = { x: -9999, y: -9999 };

  function resize() {
    const box = canvas.parentElement.getBoundingClientRect();
    W = canvas.width = box.width;
    H = canvas.height = box.height;
    const count = Math.min(68, Math.max(24, Math.floor(W / 20)));
    pts = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - .5) * .45,
      vy: (Math.random() - .5) * .45,
      r: Math.random() * 2 + 1.1,
      rojo: i % 4 === 0
    }));
  }
  resize();
  window.addEventListener("resize", resize);

  canvas.parentElement.addEventListener("mousemove", e => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  canvas.parentElement.addEventListener("mouseleave", () => { mouse.x = -9999; mouse.y = -9999; });

  if (reduce) return;

  (function loop() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.rojo ? "rgba(255, 59, 78, .85)" : "rgba(0, 217, 255, .8)";
      ctx.fill();

      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 14500) {
          const alpha = (1 - d2 / 14500) * 0.22;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = (p.rojo || q.rojo)
            ? `rgba(255, 59, 78, ${alpha})`
            : `rgba(0, 217, 255, ${alpha})`;
          ctx.stroke();
        }
      }

      const mdx = p.x - mouse.x, mdy = p.y - mouse.y;
      const md2 = mdx * mdx + mdy * mdy;
      if (md2 < 26000) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(0, 217, 255, ${(1 - md2 / 26000) * 0.35})`;
        ctx.stroke();
      }
    }
    requestAnimationFrame(loop);
  })();
}

/* ---------- Tilt 3D suave en escritorio ---------- */
function iniciarTilt() {
  if (matchMedia("(hover: none)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".tilt").forEach(card => {
    card.addEventListener("mousemove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-3px)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
  });
}

/* ---------- Cuenta regresiva ---------- */
function iniciarCuenta(fechaISO) {
  const fin = new Date(fechaISO).getTime();
  const estado = el("countdown-estado");
  const pad = n => String(n).padStart(2, "0");

  function tick() {
    const diff = fin - Date.now();
    if (diff <= 0) {
      el("cd-dias").textContent = "00";
      el("cd-horas").textContent = "00";
      el("cd-min").textContent = "00";
      el("cd-seg").textContent = "00";
      if (estado) estado.textContent = "¡Llegó el gran día! Te esperamos desde las 13:15 hs.";
      return;
    }
    el("cd-dias").textContent = pad(Math.floor(diff / 86400000));
    el("cd-horas").textContent = pad(Math.floor(diff / 3600000) % 24);
    el("cd-min").textContent = pad(Math.floor(diff / 60000) % 60);
    el("cd-seg").textContent = pad(Math.floor(diff / 1000) % 60);
  }
  tick();
  setInterval(tick, 1000);
}

/* ---------- Cronograma con filtros y miniaturas de expositores ---------- */
function iniciarCronograma(items) {
  const lista = el("lista-cronograma");
  const filtros = el("filtros-cronograma");
  if (!lista) return;

  function renderSpeakers(expositores, tituloInforme) {
    if (!Array.isArray(expositores) || !expositores.length) return "";
    return `
      <div class="tl-speakers">
        ${expositores.map(exp => `
          <button
            class="speaker-chip"
            type="button"
            data-foto="${exp.foto}"
            data-nombre="${exp.nombre}"
            data-tema="${tituloInforme}"
            aria-label="Ver foto de ${exp.nombre}"
          >
            <span class="speaker-avatar">
              <img src="${exp.foto}" alt="${exp.nombre}" loading="lazy">
            </span>
            <span>
              <span class="speaker-name">${exp.nombre}</span>
              <span class="speaker-role">Expositor/a · TIC</span>
            </span>
          </button>
        `).join("")}
      </div>
    `;
  }

  function render(filtro) {
    const filtrados = filtro === "todos" ? items : items.filter(i => i.tipo === filtro);
    lista.innerHTML = filtrados.map(c => `
      <li class="tl-item tipo-${c.tipo || "informe"}">
        <div class="tl-top">
          <time class="tl-time">${c.hora}</time>
          ${c.etiqueta ? `<span class="tl-tag">${c.etiqueta}</span>` : ""}
        </div>
        <h3>${c.titulo}</h3>
        <p>${c.detalle}</p>
        ${renderSpeakers(c.expositores, c.titulo)}
      </li>
    `).join("");
  }

  render("todos");

  lista.addEventListener("click", e => {
    const chip = e.target.closest(".speaker-chip");
    if (!chip) return;
    abrirLightboxIndividual({
      src: chip.dataset.foto,
      titulo: chip.dataset.nombre,
      texto: chip.dataset.tema
    });
  });

  if (filtros) {
    filtros.addEventListener("click", e => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      filtros.querySelectorAll(".filter-btn").forEach(b => {
        b.classList.remove("activo");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("activo");
      btn.setAttribute("aria-selected", "true");
      render(btn.dataset.filtro);
    });
  }
}

/* ---------- Carrusel 3D Coverflow + Lightbox ---------- */
let itemsCarrusel = [];
let indice = 0;
let timerAuto = null;
let arrastrando = false;
let lightboxModoCarrusel = true;

function pintarCarrusel() {
  const car = el("carrusel");
  if (!car) return;
  const slides = [...car.children];
  const n = slides.length;
  const esMovil = window.innerWidth < 640;
  const sep = esMovil ? Math.min(window.innerWidth * 0.44, 175) : 255;

  slides.forEach((slide, i) => {
    let d = i - indice;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    const abs = Math.abs(d);
    const dir = Math.sign(d);

    slide.classList.toggle("es-activa", abs === 0);

    if (abs === 0) {
      slide.style.transform = "translate3d(0px, 0px, 0px) rotateY(0deg) scale(1)";
      slide.style.opacity = "1";
      slide.style.zIndex = "30";
      slide.style.pointerEvents = "auto";
      slide.setAttribute("aria-hidden", "false");
    } else if (abs === 1) {
      slide.style.transform = `translate3d(${dir * sep}px, 6px, -140px) rotateY(${-dir * 34}deg) scale(0.84)`;
      slide.style.opacity = "0.82";
      slide.style.zIndex = "20";
      slide.style.pointerEvents = "auto";
      slide.setAttribute("aria-hidden", "true");
    } else if (abs === 2 && !esMovil) {
      slide.style.transform = `translate3d(${dir * sep * 1.78}px, 12px, -255px) rotateY(${-dir * 46}deg) scale(0.7)`;
      slide.style.opacity = "0.4";
      slide.style.zIndex = "10";
      slide.style.pointerEvents = "auto";
      slide.setAttribute("aria-hidden", "true");
    } else {
      slide.style.transform = `translate3d(${dir * sep * 2.1}px, 16px, -340px) rotateY(${-dir * 52}deg) scale(0.58)`;
      slide.style.opacity = "0";
      slide.style.zIndex = "1";
      slide.style.pointerEvents = "none";
      slide.setAttribute("aria-hidden", "true");
    }
  });

  const barra = el("carrusel-barra");
  if (barra) barra.style.width = `${((indice + 1) / n) * 100}%`;
  const estado = el("carrusel-estado");
  if (estado) {
    const actual = String(indice + 1).padStart(2, "0");
    const tot = String(n).padStart(2, "0");
    estado.textContent = `${actual} / ${tot} · Tocá la foto central para ampliar`;
  }
}

function irA(i) {
  const n = itemsCarrusel.length;
  indice = ((i % n) + n) % n;
  pintarCarrusel();
  reiniciarAuto();
}

function reiniciarAuto() {
  clearInterval(timerAuto);
  timerAuto = setInterval(() => {
    if (!el("lightbox").classList.contains("abierto")) {
      indice = (indice + 1) % itemsCarrusel.length;
      pintarCarrusel();
    }
  }, 4600);
}

function actualizarLightboxCarrusel() {
  const it = itemsCarrusel[indice];
  if (!it) return;
  el("lightbox-img").src = it.src;
  el("lightbox-img").alt = it.alt || `Momento de la carrera ${indice + 1}`;
  const tit = el("lightbox-titulo");
  const txt = el("lightbox-texto");
  tit.textContent = "";
  tit.style.display = "none";
  txt.textContent = "";
  txt.style.display = "none";
  el("lightbox-contador").textContent = `Foto ${indice + 1} de ${itemsCarrusel.length}`;
}

function abrirLightboxCarrusel(i) {
  lightboxModoCarrusel = true;
  indice = i;
  pintarCarrusel();
  actualizarLightboxCarrusel();
  const lb = el("lightbox");
  lb.classList.remove("solo-uno");
  lb.classList.add("abierto");
  document.body.style.overflow = "hidden";
}

function abrirLightboxIndividual(item) {
  lightboxModoCarrusel = false;
  el("lightbox-img").src = item.src;
  el("lightbox-img").alt = item.titulo;
  const tit = el("lightbox-titulo");
  const txt = el("lightbox-texto");
  tit.textContent = item.titulo;
  tit.style.display = "";
  txt.textContent = item.texto || "";
  txt.style.display = item.texto ? "" : "none";
  el("lightbox-contador").textContent = "Residente 4.º Año · Profesorado TIC";
  const lb = el("lightbox");
  lb.classList.add("solo-uno", "abierto");
  document.body.style.overflow = "hidden";
}

function cerrarLightbox() {
  el("lightbox").classList.remove("abierto", "solo-uno");
  document.body.style.overflow = "";
}

function iniciarCarrusel(items) {
  itemsCarrusel = items;
  const car = el("carrusel");
  const wrap = el("carrusel-wrap");
  if (!car || !wrap) return;

  car.innerHTML = "";
  items.forEach((it, i) => {
    const fig = document.createElement("figure");
    fig.className = "slide";
    fig.innerHTML = `<img src="${it.src}" alt="${it.alt || `Momento de la carrera ${i + 1}`}" loading="lazy">`;
    fig.addEventListener("click", () => {
      if (arrastrando) return;
      if (i === indice) abrirLightboxCarrusel(i);
      else irA(i);
    });
    car.appendChild(fig);
  });

  el("btn-prev").addEventListener("click", () => irA(indice - 1));
  el("btn-next").addEventListener("click", () => irA(indice + 1));

  let x0 = null, y0 = null;
  wrap.addEventListener("pointerdown", e => {
    x0 = e.clientX; y0 = e.clientY; arrastrando = false;
  });
  wrap.addEventListener("pointerup", e => {
    if (x0 === null) return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    if (Math.abs(dx) > 38 && Math.abs(dx) > Math.abs(dy)) {
      arrastrando = true;
      if (dx < 0) irA(indice + 1);
      else irA(indice - 1);
      setTimeout(() => { arrastrando = false; }, 120);
    }
    x0 = null; y0 = null;
  });
  wrap.addEventListener("pointercancel", () => { x0 = null; y0 = null; arrastrando = false; });

  wrap.addEventListener("mouseenter", () => clearInterval(timerAuto));
  wrap.addEventListener("mouseleave", reiniciarAuto);

  el("lightbox-cerrar").addEventListener("click", cerrarLightbox);
  el("lightbox-prev").addEventListener("click", () => {
    if (!lightboxModoCarrusel) return;
    irA(indice - 1); actualizarLightboxCarrusel();
  });
  el("lightbox-next").addEventListener("click", () => {
    if (!lightboxModoCarrusel) return;
    irA(indice + 1); actualizarLightboxCarrusel();
  });
  el("lightbox").addEventListener("click", e => { if (e.target.id === "lightbox") cerrarLightbox(); });

  document.addEventListener("keydown", e => {
    const abierto = el("lightbox").classList.contains("abierto");
    if (e.key === "Escape" && abierto) cerrarLightbox();
    if (e.key === "ArrowRight") {
      if (abierto && !lightboxModoCarrusel) return;
      irA(indice + 1);
      if (abierto) actualizarLightboxCarrusel();
    }
    if (e.key === "ArrowLeft") {
      if (abierto && !lightboxModoCarrusel) return;
      irA(indice - 1);
      if (abierto) actualizarLightboxCarrusel();
    }
  });

  window.addEventListener("resize", pintarCarrusel);
  pintarCarrusel();
  reiniciarAuto();
}

/* ---------- Revelado al scroll ---------- */
function iniciarReveal() {
  const nodos = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
  if (!("IntersectionObserver" in window)) {
    nodos.forEach(n => n.classList.add("en-vista"));
    return;
  }
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add("en-vista");
        obs.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  nodos.forEach(n => obs.observe(n));
}

/* ---------- Inicialización ---------- */
document.addEventListener("DOMContentLoaded", async () => {
  const datos = await cargarDatos();
  const ev = datos.evento;

  document.querySelectorAll("[data-fecha]").forEach(n => n.textContent = ev.fechaTexto);
  document.querySelectorAll("[data-hora]").forEach(n => n.textContent = ev.horaTexto);
  document.querySelectorAll("[data-lugar]").forEach(n => n.textContent = ev.lugar);
  document.querySelectorAll("a[data-maps]").forEach(a => a.href = ev.mapsUrl);

  const wa = el("btn-whatsapp");
  if (wa) wa.href = "https://wa.me/?text=" + encodeURIComponent(ev.mensajeWhatsapp);

  const calGoogle = el("btn-cal-google");
  if (calGoogle) {
    const ini = new Date(ev.fechaISO);
    const fin = new Date(ini.getTime() + 3.75 * 3600000);
    const fmt = d => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    calGoogle.href = "https://calendar.google.com/calendar/render?action=TEMPLATE"
      + "&text=" + encodeURIComponent("Ateneo de Residencia TIC 2026 — IES N.º 9")
      + "&dates=" + fmt(ini) + "/" + fmt(fin)
      + "&details=" + encodeURIComponent("Cierre del trayecto de formación docente inicial · 4.º año TIC. https://sebasrs79.github.io/invitacionateneo/")
      + "&location=" + encodeURIComponent(ev.lugar);
  }

  const btnCoords = el("btn-copiar-coords");
  if (btnCoords) {
    btnCoords.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(ev.coordenadas);
        mostrarToast("📋 Coordenadas copiadas al portapapeles");
      } catch {
        mostrarToast("Coordenadas: " + ev.coordenadas);
      }
    });
  }

  const linkLanding = el("link-landing");
  if (linkLanding) linkLanding.href = ev.landingUrl;

  iniciarNavegacionYScroll();
  iniciarCuenta(ev.fechaISO);
  iniciarParticulas();
  iniciarTilt();
  iniciarCronograma(datos.cronograma);
  iniciarCarrusel(datos.carrusel);
  iniciarReveal();
});
