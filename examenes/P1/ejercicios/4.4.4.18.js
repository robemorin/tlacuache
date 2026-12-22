import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de árbol sin reposición (frutas)",
    tipo: 1,
    puntos: 6,
    traza: "2015NOVStudiesSL01-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un cuenco de fruta contiene $3$ peras y $5$ manzanas. Hori escoge al azar una de las frutas del cuenco y se la come. A continuación elige al azar otra fruta del mismo cuenco.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Complete</strong> el siguiente diagrama de árbol.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="diagrama-centro">
        <svg width="420" height="220" viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 14px;">
          <!-- Primera rama -->
          <line x1="40" y1="110" x2="155" y2="60" stroke="#111" stroke-width="1.5"/>
          <line x1="40" y1="110" x2="155" y2="160" stroke="#111" stroke-width="1.5"/>
          <text x="82" y="70" text-anchor="middle">3</text>
          <line x1="74" y1="75" x2="90" y2="75" stroke="#111" stroke-width="1"/>
          <text x="82" y="90" text-anchor="middle">8</text>
          <line x1="72" y1="158" x2="108" y2="158" stroke="#111" stroke-width="1"/>
          <text x="165" y="64">pera</text>
          <text x="165" y="164">manzana</text>
          <!-- Segunda rama desde pera -->
          <line x1="225" y1="60" x2="320" y2="25" stroke="#111" stroke-width="1.5"/>
          <line x1="225" y1="60" x2="320" y2="95" stroke="#111" stroke-width="1.5"/>
          <line x1="248" y1="30" x2="282" y2="30" stroke="#111" stroke-width="1"/>
          <line x1="248" y1="90" x2="282" y2="90" stroke="#111" stroke-width="1"/>
          <text x="330" y="30">pera</text>
          <text x="330" y="99">manzana</text>
          <!-- Segunda rama desde manzana -->
          <line x1="238" y1="160" x2="320" y2="125" stroke="#111" stroke-width="1.5"/>
          <line x1="238" y1="160" x2="320" y2="195" stroke="#111" stroke-width="1.5"/>
          <line x1="252" y1="130" x2="286" y2="130" stroke="#111" stroke-width="1"/>
          <line x1="252" y1="190" x2="286" y2="190" stroke="#111" stroke-width="1"/>
          <text x="330" y="130">pera</text>
          <text x="330" y="199">manzana</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> la probabilidad de que las dos frutas que ha elegido Hori sean del mismo tipo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="7" color="gray" alto="28"></tlacuache-renglon>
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
