import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.1. Operaciones numéricas",
    seccion: "1.1.1. Notación científica",
    titulo: "Notación científica: fila de caramelos y río Amazonas",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYStudiesSL01-TZ2-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El año pasado una fábrica sudamericana de dulces vendió $4.8 \\times 10^8$ dulces esféricos. Cada dulce tiene un diámetro de $2.5\\text{ cm}$.</p>
      <p>La fábrica está produciendo un anuncio que muestra todos estos dulces colocados en una línea recta.</p>

      <div class="diagrama-centro">
        <svg width="420" height="100" viewBox="0 0 420 100" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrow-start" markerWidth="7" markerHeight="7" refX="1" refY="3.5" orient="auto">
              <polygon points="7,0 0,3.5 7,7" fill="#111"/>
            </marker>
            <marker id="arrow-end" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <polygon points="0,0 7,3.5 0,7" fill="#111"/>
            </marker>
          </defs>
          <text x="20" y="55" font-family="Georgia, serif" font-size="18" fill="#111">...</text>
          <!-- 4 círculos tangentes de radio 40 -->
          <circle cx="90" cy="50" r="40" fill="none" stroke="#111" stroke-width="1.3"/>
          <circle cx="170" cy="50" r="40" fill="none" stroke="#111" stroke-width="1.3"/>
          <circle cx="250" cy="50" r="40" fill="none" stroke="#111" stroke-width="1.3"/>
          <circle cx="330" cy="50" r="40" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Flechas de diámetro -->
          <line x1="52" y1="50" x2="128" y2="50" stroke="#111" stroke-width="1" marker-start="url(#arrow-start)" marker-end="url(#arrow-end)"/>
          <line x1="132" y1="50" x2="208" y2="50" stroke="#111" stroke-width="1" marker-start="url(#arrow-start)" marker-end="url(#arrow-end)"/>
          <line x1="212" y1="50" x2="288" y2="50" stroke="#111" stroke-width="1" marker-start="url(#arrow-start)" marker-end="url(#arrow-end)"/>
          <line x1="292" y1="50" x2="368" y2="50" stroke="#111" stroke-width="1" marker-start="url(#arrow-start)" marker-end="url(#arrow-end)"/>
          <!-- Etiquetas 2.5 cm -->
          <text x="90" y="44" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#111">2.5 cm</text>
          <text x="170" y="44" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#111">2.5 cm</text>
          <text x="250" y="44" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#111">2.5 cm</text>
          <text x="330" y="44" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#111">2.5 cm</text>
          <text x="384" y="55" font-family="Georgia, serif" font-size="18" fill="#111">...</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la longitud, en $\\text{cm}$, de esta línea. Dé su respuesta en la forma $a \\times 10^k$, donde $1 \\le a < 10$ y $k \\in \\mathbb{Z}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>El anuncio afirma que la longitud de esta línea es $x$ veces la longitud del río Amazonas. La longitud del río Amazonas es de $6400\\text{ km}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) (i) <strong>Escriba</strong> la longitud del río Amazonas en $\\text{cm}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Halle</strong> el valor de $x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Trabajo y respuestas:</div>
        <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            Consultar markscheme oficial.
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
