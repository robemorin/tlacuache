import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Triángulo de las Bermudas: regla del coseno y área",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYStudiesSL01-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Cuando Bermudas ($\\text{B}$), Puerto Rico ($\\text{P}$), y Miami ($\\text{M}$) se unen en un mapa utilizando líneas rectas se forma un triángulo. A este triángulo se le conoce con el nombre de Triángulo de las Bermudas.</p>
      <p>Según el mapa, la distancia $\\text{MB}$ es igual a $1650\\text{ km}$, la distancia $\\text{MP}$ es igual a $1500\\text{ km}$ y el ángulo $\\text{BMP}$ mide $57^\\circ$.</p>
      <div class="nota-escala">la figura no está dibujada a escala</div>
      <div class="diagrama-centro">
        <svg width="300" height="210" viewBox="0 0 300 210" aria-label="Triángulo de las Bermudas BMP">
          <polygon points="55,135 210,25 235,180" fill="none" stroke="#111" stroke-width="1.5"/>
          <path d="M 88 112 A 40 40 0 0 1 93 144" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="40" y="140" font-family="Georgia, serif" font-size="14">M</text>
          <text x="210" y="18" font-family="Georgia, serif" font-size="14">B</text>
          <text x="242" y="188" font-family="Georgia, serif" font-size="14">P</text>
          <text x="76" y="133" font-family="Georgia, serif" font-size="12">$57^\\circ$</text>
          <text x="122" y="72" font-family="Georgia, serif" font-size="13" transform="rotate(-35 122 72)" text-anchor="middle">1650 km</text>
          <text x="142" y="176" font-family="Georgia, serif" font-size="13" transform="rotate(14 142 176)" text-anchor="middle">1500 km</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Calcule</strong> la distancia que hay entre Bermudas y Puerto Rico, $\\text{BP}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Calcule</strong> el área del Triángulo de las Bermudas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
