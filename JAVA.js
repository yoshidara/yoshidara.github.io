// Base de datos local simulada para alimentar los artículos dinámicos en el Modal
const uvmWikiData = {
    research: {
        title: "User Research Avanzado",
        content: "<h4>Metodologías de Investigación</h4><p>El User Research se enfoca en comprender los comportamientos, necesidades y motivaciones del usuario a través de observaciones estructuradas, entrevistas a profundidad y pruebas de usabilidad.</p><h4>Técnicas Comunes</h4><p>Incluye mapeos de empatía, User Personas, y Customer Journey Maps automatizados para identificar puntos de dolor reales en interfaces transaccionales.</p>"
    },
    arquitectura: {
        title: "Arquitectura de Información",
        content: "<h4>Estructuración del Contenido</h4><p>Consiste en organizar y etiquetar sitios web y aplicaciones para asegurar que los usuarios encuentren la información de forma intuitiva.</p><h4>Card Sorting</h4><p>Utiliza ejercicios prácticos con usuarios para validar categorías taxonómicas y árboles de navegación lógicos.</p>"
    },
    sistemas: {
        title: "Sistemas de Diseño UI",
        content: "<h4>Escalabilidad Gráfica</h4><p>Un sistema de diseño es una biblioteca centralizada de componentes visuales, tokens de diseño y pautas de código reutilizables.</p><h4>Beneficios organizacionales</h4><p>Garantiza consistencia absoluta en el producto digital y acelera de manera drástica los ciclos de desarrollo entre diseñadores y programadores front-end.</p>"
    },
    metricas: {
        title: "Métricas y Analítica UX",
        content: "<h4>Medición de la Experiencia</h4><p>Las métricas cuantifican el impacto del diseño. Se dividen en métricas de comportamiento (Tasa de Éxito de Tareas, Tiempo por Tarea, Errores) y métricas de actitud (SUS - System Usability Scale, NPS).</p>"
    },
    intro: {
        title: "Introducción al Diseño UX",
        content: "<h4>¿Qué es la experiencia de usuario?</h4><p>Es el proceso de diseñar productos digitales que proporcionen experiencias significativas y relevantes a los usuarios. Esto implica el diseño de todo el proceso de adquisición e integración del producto, incluidos los aspectos de marca, diseño, usabilidad y función.</p>"
    },
    jerarquia: {
        title: "Jerarquías e Impacto Visual",
        content: "<h4>Principios de Diseño Visual</h4><p>La jerarquía visual organiza los elementos de diseño de tal forma que los ojos del usuario sigan un orden de importancia predeterminado (por tamaño, color, contraste, alineación y repetición).</p>"
    },
    wireframes: {
        title: "Glosario: ¿Qué son Wireframes?",
        content: "<h4>Planos de Pantalla</h4><p>Un wireframe es un esquema básico en baja fidelidad que ilustra de manera simplificada la estructura de una pantalla, priorizando la disposición de elementos sobre el diseño visual definitivo.</p>"
    },
    heuristicas: {
        title: "10 Heurísticas de Jakob Nielsen",
        content: "<h4>Principios de Usabilidad</h4><p>Son reglas generales aplicadas a las interfaces para mejorar drásticamente su usabilidad. Incluyen la visibilidad del estado del sistema, la correspondencia entre el sistema y el mundo real, el control y libertad del usuario, y la consistencia de estándares.</p>"
    }
};

// 1. Control del Sistema de Pestañas (Tabs)
function switchTab(event, tabId) {
    // Quitar clase activa a todos los botones
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // Ocultar todos los contenidos de pestaña
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => content.classList.remove('active'));
    
    // Activar pestaña actual
    event.currentTarget.classList.add('active');
    document.getElementById(tabId).classList.add('active');
}

// 2. Control de Ventanas Modales e Inyección de Contenido
function openMenuUX(key) {
    openArticles(key);
}

function openArticles(key) {
    const modal = document.getElementById('uxModal');
    const body = document.getElementById('modalBody');
    
    if(uvmWikiData[key]) {
        body.innerHTML = `
            <h3>${uvmWikiData[key].title}</h3>
            ${uvmWikiData[key].content}
        `;
        modal.classList.add('active');
    } else {
        body.innerHTML = `<h3>Artículo no disponible</h3><p>Próximamente se integrará este contenido.</p>`;
        modal.classList.add('active');
    }
}

function closeModal() {
    const modal = document.getElementById('uxModal');
    modal.classList.remove('active');
}

// Cerrar modal si el usuario hace clic afuera de la tarjeta blanca
window.onclick = function(event) {
    const modal = document.getElementById('uxModal');
    if (event.target === modal) {
        modal.classList.remove('active');
    }
}

// 3. Sistema de Buscador en Tiempo Real (Live Search)
function liveSearch() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    const articles = document.querySelectorAll('.article-card');
    
    articles.forEach(article => {
        const title = article.querySelector('h4').innerText.toLowerCase();
        const paragraph = article.querySelector('p').innerText.toLowerCase();
        
        if (title.includes(input) || paragraph.includes(input)) {
            article.style.display = "flex";
        } else {
            article.style.display = "none";
        }
    });
}

// 4. Animación Automática de los Contadores de Estadísticas al cargar
document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        let count = 0;
        const speed = target / 30; // Controla la velocidad de la animación

        const updateCount = () => {
            if(count < target) {
                count = Math.ceil(count + speed);
                counter.innerText = count;
                setTimeout(updateCount, 25);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
});