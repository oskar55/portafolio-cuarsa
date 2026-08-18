// ===== Cuarsa Studio — Portafolio de sitios web =====

const proyectos = [
  {
    nombre: "Cuarsa",
    categoria: "Marca propia",
    url: "https://cuarsa.com/",
    color: "navy"
  },
  {
    nombre: "UniMisión Paz",
    categoria: "Educación",
    url: "https://unimisionpaz.edu.co/",
    color: "blue"
  },
  {
    nombre: "Fundación Misión Paz",
    categoria: "Fundación",
    url: "https://fundacionmisionpaz.org/",
    color: "purple"
  },
  {
    nombre: "Soldarco",
    categoria: "Industria & soldadura",
    url: "https://soldarco.com.co/",
    color: "lime"
  },
  {
    nombre: "ETRNO Club",
    categoria: "E-commerce",
    url: "https://etrnoclub.com/store-club/",
    color: "navy"
  },
  {
    nombre: "Landlocked Seafoods",
    categoria: "Alimentos del mar",
    url: "https://landlockedseafoods.com/",
    color: "blue"
  },
  {
    nombre: "Misión Paz",
    categoria: "Fundación",
    url: "https://misionpaz.org/",
    color: "purple"
  },
  {
    nombre: "Doctor Fajas",
    categoria: "Moda & bienestar",
    url: "https://doctorfajas.com/es/",
    color: "lime"
  },
  {
    nombre: "Travel Fans Agency",
    categoria: "Turismo",
    url: "https://travelfansagency.com/",
    color: "navy"
  },
  {
    nombre: "AS Professional Furniture Repair",
    categoria: "Servicios profesionales",
    url: "https://asprofessionalfurniturerepair.com/",
    color: "blue"
  },
  {
    nombre: "Fertti",
    categoria: "Agroindustria",
    url: "https://fertti.com.co/",
    color: "purple"
  },
  {
    nombre: "APH Administraciones",
    categoria: "Administración & propiedad horizontal",
    url: "https://aphadministraciones.com/",
    color: "lime"
  }
];

function dominio(url){
  return new URL(url).hostname.replace(/^www\./, "");
}

function faviconUrl(url){
  return `https://www.google.com/s2/favicons?domain=${dominio(url)}&sz=64`;
}

function renderPortafolio(){
  const grid = document.getElementById("portfolio-grid");
  const html = proyectos.map(p => `
    <a class="card card-${p.color}" href="${p.url}" target="_blank" rel="noopener">
      <div class="card-top">
        <span class="card-favicon">
          <img src="${faviconUrl(p.url)}" alt="" loading="lazy" onerror="this.style.display='none'">
        </span>
        <span class="card-arrow">↗</span>
      </div>
      <div class="card-body">
        <span class="card-category">${p.categoria}</span>
        <h3 class="card-name">${p.nombre}</h3>
        <span class="card-domain">${dominio(p.url)}</span>
      </div>
    </a>
  `).join("");
  grid.innerHTML = html;

  const countEl = document.getElementById("project-count");
  if (countEl) countEl.textContent = proyectos.length;
}

document.addEventListener("DOMContentLoaded", () => {
  renderPortafolio();
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
