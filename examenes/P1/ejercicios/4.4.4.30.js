import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Probabilidades en diagrama de Venn de tres conjuntos",
    tipo: 1,
    puntos: 6,
    traza: "2007NOVMSL01-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama de Venn muestra información sobre $120$ alumnos de un colegio. De ellos, $40$ estudian chino ($C$), $35$ estudian japonés ($J$) y $30$ estudian español ($S$).</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="280" height="220" viewBox="0 0 280 220" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="10" width="260" height="200" fill="none" stroke="#111" stroke-width="1.2"/>
          <circle cx="108" cy="88" r="56" fill="none" stroke="#111" stroke-width="1.4"/>
          <circle cx="172" cy="88" r="56" fill="none" stroke="#111" stroke-width="1.4"/>
          <circle cx="140" cy="140" r="56" fill="none" stroke="#111" stroke-width="1.4"/>
          <text x="42" y="42" font-family="Georgia, serif" font-style="italic" font-size="16">C</text>
          <text x="228" y="42" font-family="Georgia, serif" font-style="italic" font-size="16">J</text>
          <text x="196" y="192" font-family="Georgia, serif" font-style="italic" font-size="16">S</text>
          <text x="140" y="74" text-anchor="middle" font-family="Georgia, serif" font-size="15">8</text>
          <text x="140" y="108" text-anchor="middle" font-family="Georgia, serif" font-size="15">5</text>
          <text x="111" y="125" text-anchor="middle" font-family="Georgia, serif" font-size="15">4</text>
          <text x="169" y="125" text-anchor="middle" font-family="Georgia, serif" font-size="15">7</text>
        </svg>
      </div>
      <p>Se elige un alumno al azar del grupo. <strong>Halle</strong> la probabilidad de que el alumno</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) estudie exactamente dos de estos idiomas;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) estudie solamente japonés;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) no estudie ninguno de estos idiomas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="26"></tlacuache-renglon>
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
