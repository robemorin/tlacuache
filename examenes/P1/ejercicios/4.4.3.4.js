import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.3. Probabilidad condicionada",
    titulo: "Probabilidad sin reposición y condicionada con bolas",
    tipo: 1,
    puntos: 6,
    traza: "2020NOVStudiesSL01-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Srinivasa introduce en una caja las nueve bolas rotuladas que se muestran a continuación.</p>
      <div class="diagrama-centro">
        <svg width="450" height="54" viewBox="0 0 450 54">
          <g font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="bold" text-anchor="middle">
            <circle cx="25" cy="27" r="20" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/><text x="25" y="33">R</text>
            <circle cx="75" cy="27" r="20" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/><text x="75" y="33">A</text>
            <circle cx="125" cy="27" r="20" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/><text x="125" y="33">M</text>
            <circle cx="175" cy="27" r="20" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/><text x="175" y="33">A</text>
            <circle cx="225" cy="27" r="20" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/><text x="225" y="33">N</text>
            <circle cx="275" cy="27" r="20" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/><text x="275" y="33">U</text>
            <circle cx="325" cy="27" r="20" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/><text x="325" y="33">J</text>
            <circle cx="375" cy="27" r="20" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/><text x="375" y="33">A</text>
            <circle cx="425" cy="27" r="20" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/><text x="425" y="33">N</text>
          </g>
        </svg>
      </div>
      <p>Entonces, Srinivasa saca de la caja dos bolas al azar, de una en una. La primera bola <strong>no se vuelve a introducir</strong> antes de sacar la segunda.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Halle</strong> la probabilidad de que la primera bola que saque esté:
          <div class="subapartado">(i) rotulada con una A</div>
          <div class="subapartado">(ii) rotulada con una A o rotulada con una N</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la probabilidad de que la segunda bola que saque esté rotulada con una A, sabiendo que la primera bola que sacó estaba rotulada con una N.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la probabilidad de que las dos bolas que saque estén rotuladas con una N.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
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
