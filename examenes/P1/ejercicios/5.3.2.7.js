import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Optimización del área de un huerto rectangular",
    tipo: 1,
    puntos: 6,
    traza: "2015NOVStudiesSL01-TZ0-13"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Wahanui está construyendo un huerto <strong>rectangular</strong> pegado a una de las paredes de su granja. Va a poner también una valla alrededor del huerto.</p>
      <p>La valla tendrá una longitud total de $60\\text{ m}$ y cercará al huerto por tres de sus lados, tal y como se muestra en la siguiente figura.</p>
      <div class="diagrama-centro">
        <svg width="420" height="145" viewBox="0 0 420 145" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
          <!-- Pared de la granja -->
          <rect x="65" y="10" width="290" height="28" fill="#cbd5e1"/>
          <text x="210" y="29" text-anchor="middle" font-family="Arial, sans-serif" font-size="13">Granja</text>
          <!-- Huerto rectangular -->
          <polyline points="95,38 95,112 325,112 325,38" fill="none" stroke="#111" stroke-width="1.5"/>
          <text x="210" y="79" text-anchor="middle" font-family="Arial, sans-serif" font-size="13">Huerto</text>
          <!-- Etiquetas x metros, y metros -->
          <text x="86" y="79" text-anchor="end"><tspan font-style="italic">x</tspan> metros</text>
          <text x="210" y="132" text-anchor="middle"><tspan font-style="italic">y</tspan> metros</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> una ecuación que exprese la longitud total de la valla, $60\\text{ m}$, <strong>en función de $x$ y de $y$</strong>.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> el área del huerto <strong>en función de $x$</strong>.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong>, en $\\text{m}^2$, el área máxima del huerto.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="8" color="gray" alto="28"></tlacuache-renglon>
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
