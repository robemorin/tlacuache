import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de árbol y probabilidad sin reposición",
    tipo: 1,
    puntos: 6,
    traza: "2007NOVMSL01-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una bolsa contiene cuatro manzanas ($A$) y seis plátanos ($B$). Se saca una fruta de la bolsa y se come. Luego se saca una segunda fruta y se come.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Complete</strong> el siguiente diagrama de árbol escribiendo las probabilidades en los espacios provistos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="340" height="230" viewBox="0 0 340 230" xmlns="http://www.w3.org/2000/svg">
          <!-- Primera ramificación -->
          <line x1="30" y1="115" x2="145" y2="62" stroke="#111" stroke-width="1.4"/>
          <line x1="30" y1="115" x2="145" y2="168" stroke="#111" stroke-width="1.4"/>
          <line x1="68" y1="84" x2="94" y2="84" stroke="#111" stroke-width="1.2"/>
          <line x1="68" y1="158" x2="94" y2="158" stroke="#111" stroke-width="1.2"/>
          <text x="155" y="66" font-family="Georgia, serif" font-style="italic" font-size="15">A</text>
          <text x="155" y="173" font-family="Georgia, serif" font-style="italic" font-size="15">B</text>
          <!-- Segunda ramificación superior -->
          <line x1="172" y1="60" x2="280" y2="22" stroke="#111" stroke-width="1.4"/>
          <line x1="172" y1="60" x2="280" y2="98" stroke="#111" stroke-width="1.4"/>
          <line x1="212" y1="30" x2="238" y2="30" stroke="#111" stroke-width="1.2"/>
          <line x1="212" y1="95" x2="238" y2="95" stroke="#111" stroke-width="1.2"/>
          <text x="290" y="26" font-family="Georgia, serif" font-style="italic" font-size="15">A</text>
          <text x="290" y="102" font-family="Georgia, serif" font-style="italic" font-size="15">B</text>
          <!-- Segunda ramificación inferior -->
          <line x1="172" y1="170" x2="280" y2="132" stroke="#111" stroke-width="1.4"/>
          <line x1="172" y1="170" x2="280" y2="208" stroke="#111" stroke-width="1.4"/>
          <line x1="212" y1="140" x2="238" y2="140" stroke="#111" stroke-width="1.2"/>
          <line x1="212" y1="205" x2="238" y2="205" stroke="#111" stroke-width="1.2"/>
          <text x="290" y="136" font-family="Georgia, serif" font-style="italic" font-size="15">A</text>
          <text x="290" y="212" font-family="Georgia, serif" font-style="italic" font-size="15">B</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la probabilidad de que se haya comido una fruta de cada tipo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="9" color="gray" alto="26"></tlacuache-renglon>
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
