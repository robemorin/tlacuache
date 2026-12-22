import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de Venn de tres conjuntos y probabilidad condicionada",
    tipo: 1,
    puntos: 6,
    traza: "2019MAYStudiesSL01-TZ2-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una cafetería escolar vende tres sabores de batidos: mango ($M$), kiwi ($K$) y plátano ($B$). Se encuestó a $85$ estudiantes sobre cuáles de estos tres sabores les gustaban.</p>
      <p style="margin-left: 36px;">
        A $35$ estudiantes les gustó el mango, a $37$ les gustó el plátano y a $26$ les gustó el kiwi<br>
        A $2$ les gustaron los tres sabores<br>
        A $20$ les gustaron tanto el mango como el plátano<br>
        A $14$ les gustaron el mango y el kiwi<br>
        A $3$ les gustaron el plátano y el kiwi
      </p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Utilizando</strong> la información dada, <strong>complete</strong> el siguiente diagrama de Venn.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="diagrama-centro">
        <svg width="360" height="230" viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg">
          <rect x="28" y="10" width="310" height="210" fill="none" stroke="#111" stroke-width="1.4"/>
          <text x="10" y="24" font-family="Georgia, serif" font-size="14" fill="#111">U</text>
          <!-- Circles -->
          <circle cx="145" cy="92" r="56" fill="none" stroke="#111" stroke-width="1.3"/>
          <circle cx="221" cy="92" r="56" fill="none" stroke="#111" stroke-width="1.3"/>
          <circle cx="183" cy="148" r="56" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Labels -->
          <text x="90" y="42" font-family="Georgia, serif" font-style="italic" font-size="15" fill="#111">M</text>
          <text x="266" y="42" font-family="Georgia, serif" font-style="italic" font-size="15" fill="#111">B</text>
          <text x="234" y="206" font-family="Georgia, serif" font-style="italic" font-size="15" fill="#111">K</text>
          <!-- Center value -->
          <text x="183" y="116" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#111">2</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el número de estudiantes encuestados a los que no les gustó ninguno de los tres sabores.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Se elige un estudiante al azar entre los estudiantes encuestados. <strong>Halle</strong> la probabilidad de que a este estudiante le gusten los batidos de kiwi dado que le gustan los batidos de mango.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
        <tlacuache-renglon n="4" color="gray" alto="26"></tlacuache-renglon>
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
