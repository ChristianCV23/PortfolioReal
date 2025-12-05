async function loadPortfolio() {
  try {
    const res = await fetch("data.json");
    const data = await res.json();
    renderPortfolio(data);
  } catch (e) {
    const app = document.getElementById("app");
    app.innerHTML = `
      <section class="section">
        <div class="section-header">
          <h2 class="section-title">Error</h2>
        </div>
        <p>No se pudo cargar el contenido del portfolio. Revisa la ruta de <code>data.json</code>.</p>
      </section>
    `;
  }
}

function renderPortfolio(data) {
  const app = document.getElementById("app");
  app.innerHTML = `
    ${renderPresentacion(data.presentacion)}
    ${renderEducacionExperiencia(data.educacion, data.experiencia)}
    ${renderCV(data.cv, data.presentacion)}
    ${renderProyectos(data.proyectos)}
    ${renderSkills(data.skills)}
    ${renderContacto(data.contacto)}
  `;
  animateSkillBars();
  setupForm();
}

function renderPresentacion(p) {
  return `
    <section id="presentacion" class="section">
      <div class="section-header">
        <h2 class="section-title">Presentación</h2>
        <span class="section-kicker">Quién soy y qué hago</span>
      </div>
      <div class="hero">
        <div>
          <div class="hero-role">${p.rolPrincipal}</div>
          <h1 class="hero-heading">${p.nombre}</h1>
          <p class="hero-tagline">Me especializo en ${p.intereses}.</p>
          <p class="hero-statement">${p.statement}</p>
          <div class="hero-meta">
            <span class="badge">
              <span class="badge-dot"></span>
              ${p.disponibilidad}
            </span>
            <span class="badge">📍 ${p.ubicacion}</span>
          </div>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#proyectos">Ver proyectos</a>
            <a class="btn btn-ghost" href="#cv">Descargar CV</a>
          </div>
        </div>
        <div class="hero-avatar-wrapper">
          <div class="hero-avatar-ring"></div>
          <div class="hero-avatar">
            ${getInitials(p.nombre)}
          </div>
          <div class="hero-avatar-label">${p.rolPrincipal}</div>
        </div>
      </div>
    </section>
  `;
}

function renderEducacionExperiencia(educacion, experiencia) {
  return `
    <section id="educacion-experiencia" class="section">
      <div class="section-header">
        <h2 class="section-title">Educación y experiencia</h2>
        <span class="section-kicker">Formación y recorrido profesional</span>
      </div>
      <div class="timeline">
        <div class="timeline-group">
          <h3>Educación</h3>
          ${educacion
            .map(
              (item) => `
            <article class="timeline-item">
              <div class="timeline-header">
                <h4 class="timeline-title">${item.titulo}</h4>
                <span class="timeline-badge">Formación</span>
              </div>
              <div class="timeline-meta">
                <span>${item.institucion}</span>
                <span>${item.periodo}</span>
              </div>
              <p class="timeline-description">${item.descripcion}</p>
            </article>
          `
            )
            .join("")}
        </div>
        <div class="timeline-group">
          <h3>Experiencia</h3>
          ${experiencia
            .map(
              (item) => `
            <article class="timeline-item">
              <div class="timeline-header">
                <h4 class="timeline-title">${item.rol}</h4>
                <span class="timeline-badge">${item.empresa}</span>
              </div>
              <div class="timeline-meta">
                <span>${item.ubicacion}</span>
                <span>${item.periodo}</span>
              </div>
              <p class="timeline-description">${item.descripcion}</p>
            </article>
          `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

function renderCV(cv, p) {
  return `
    <section id="cv" class="section">
      <div class="section-header">
        <h2 class="section-title">Currículum descargable</h2>
        <span class="section-kicker">Detalle de experiencia y formación</span>
      </div>
      <div class="cv-card">
        <div class="cv-text">
          <p>${cv.resumen}</p>
          <p class="cv-meta">
            Formato: <span>${cv.formato}</span> · Tamaño aproximado: <span>${cv.tamanio}</span><br>
            Idiomas: <span>${cv.idiomas}</span>
          </p>
        </div>
        <div class="cv-cta">
          <a class="btn btn-primary" href="${cv.url}" download>
            Descargar CV (${cv.formato})
          </a>
          <p class="cv-note">
            Si necesitas una versión adaptada a un rol concreto, puedes indicármelo en el mensaje de contacto.
          </p>
        </div>
      </div>
    </section>
  `;
}

function renderProyectos(proyectos) {
  return `
    <section id="proyectos" class="section">
      <div class="section-header">
        <h2 class="section-title">Proyectos</h2>
        <span class="section-kicker">Trabajo reciente y relevante</span>
      </div>
      <p class="section-subtitle">
        Una selección de proyectos donde he participado, con foco en claridad, rendimiento y experiencia de usuario.
      </p>
      <div class="projects-grid">
        ${proyectos
          .map(
            (p) => `
          <article class="project-card">
            <div class="project-thumb" style="background-image:url('${p.imagen}')">
              <span class="project-status">
                ${p.status === "online" ? "En producción" : "Proyecto interno"}
              </span>
            </div>
            <div class="project-content">
              <h3 class="project-title">${p.titulo}</h3>
              <p class="project-description">${p.resumen}</p>
              <p class="project-description">
                <strong>Rol:</strong> ${p.queHice}<br>
                <strong>Resultado:</strong> ${p.resultado}
              </p>
              <div class="project-meta">
                ${p.tecnologias
                  .map((t) => `<span class="chip">${t}</span>`)
                  .join("")}
              </div>
              <div class="project-links">
                ${
                  p.urlDemo
                    ? `<a class="link-inline" href="${p.urlDemo}" target="_blank" rel="noreferrer">Ver demo</a>`
                    : ""
                }
                ${
                  p.urlRepo
                    ? `<a class="link-inline" href="${p.urlRepo}" target="_blank" rel="noreferrer">Código</a>`
                    : ""
                }
              </div>
            </div>
          </article>
        `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderSkills(skills) {
  return `
    <section id="skills" class="section">
      <div class="section-header">
        <h2 class="section-title">Hard y soft skills</h2>
        <span class="section-kicker">Lo que sé hacer y cómo trabajo</span>
      </div>
      <div class="skills-wrapper">
        <div>
          <h3 class="skills-group-title">Hard skills</h3>
          <div class="skill-list">
            ${skills.hard
              .map(
                (s) => `
              <div class="skill-item">
                <span class="skill-label">${s.nombre}</span>
                <div class="skill-bar" data-level="${s.nivel}">
                  <div class="skill-bar-fill"></div>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
        <div>
          <h3 class="skills-group-title">Soft skills</h3>
          <div class="badge-cloud">
            ${skills.soft
              .map((s) => `<span class="badge-soft">${s}</span>`)
              .join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderContacto(contacto) {
  return `
    <section id="contacto" class="section">
      <div class="section-header">
        <h2 class="section-title">Contacto y propuesta de valor</h2>
        <span class="section-kicker">Cómo puedo aportar a tu equipo</span>
      </div>
      <div class="contact-layout">
        <div>
          <p class="contact-text">${contacto.despedida}</p>
          <p class="contact-text" style="margin-top:0.75rem;">
            ${contacto.propuestaValor}
          </p>
          <div class="contact-list">
            <span><strong>Email:</strong> <a class="contact-link" href="mailto:${contacto.email}">${contacto.email}</a></span>
            <span><strong>Teléfono:</strong> <span class="contact-value">${contacto.telefono}</span></span>
            <span><strong>LinkedIn:</strong> <a class="contact-link" href="${contacto.linkedin}" target="_blank" rel="noreferrer">${contacto.linkedin}</a></span>
            <span><strong>GitHub:</strong> <a class="contact-link" href="${contacto.github}" target="_blank" rel="noreferrer">${contacto.github}</a></span>
          </div>
        </div>
        <div>
          <form class="contact-form" id="contact-form" novalidate>
            <div class="contact-form-row">
              <label for="nombre">Nombre</label>
              <input id="nombre" name="nombre" type="text" required />
            </div>
            <div class="contact-form-row">
              <label for="email">Email</label>
              <input id="email" name="email" type="email" required />
              <span class="form-helper">Solo se utilizará para responder a tu mensaje.</span>
            </div>
            <div class="contact-form-row">
              <label for="mensaje">Mensaje</label>
              <textarea id="mensaje" name="mensaje" rows="4" required></textarea>
            </div>
            <button type="submit" class="btn btn-primary">Enviar mensaje</button>
            <div id="form-message" class="form-message"></div>
          </form>
        </div>
      </div>
    </section>
  `;
}

function animateSkillBars() {
  const bars = document.querySelectorAll(".skill-bar");
  bars.forEach((bar) => {
    const level = bar.getAttribute("data-level") || 0;
    const fill = bar.querySelector(".skill-bar-fill");
    requestAnimationFrame(() => {
      fill.style.width = level + "%";
    });
  });
}

function setupForm() {
  const form = document.getElementById("contact-form");
  const messageEl = document.getElementById("form-message");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    messageEl.textContent = "";

    const nombre = form.nombre.value.trim();
    const email = form.email.value.trim();
    const mensaje = form.mensaje.value.trim();

    if (!nombre || !email || !mensaje) {
      messageEl.textContent = "Por favor, completa todos los campos.";
      messageEl.className = "form-message error";
      return;
    }

    const emailValid = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
    if (!emailValid) {
      messageEl.textContent = "Introduce un email válido.";
      messageEl.className = "form-message error";
      return;
    }

    messageEl.textContent = "Mensaje listo para enviar. Puedes integrar aquí tu servicio de email (por ejemplo, un backend o una API).";
    messageEl.className = "form-message success";
    form.reset();
  });
}

function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  loadPortfolio();
});
