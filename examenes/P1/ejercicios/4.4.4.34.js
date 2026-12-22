import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de árbol y probabilidad condicionada",
    tipo: 1,
    puntos: 7,
    traza: "2010NOVMSL01-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama muestra las probabilidades de los sucesos $A$ y $B$, siendo $\\text{P}(A') = p$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="320" height="200" viewBox="0 0 320 200" aria-label="Diagrama de árbol de probabilidades para los sucesos A y B">
          <!-- First level branches -->
          <line x1="30" y1="100" x2="125" y2="50" stroke="#111" stroke-width="1.4"/>
          <line x1="30" y1="100" x2="125" y2="150" stroke="#111" stroke-width="1.4"/>
          <!-- Labels level 1 -->
          <text x="132" y="55" font-family="Georgia, serif" font-style="italic" font-size="14" fill="#111">A</text>
          <text x="132" y="155" font-family="Georgia, serif" font-style="italic" font-size="14" fill="#111">A′</text>
          <!-- Probabilities level 1 -->
          <text x="72" y="58" font-family="Georgia, serif" font-size="12" text-anchor="middle" fill="#111">1</text>
          <line x1="66" y1="62" x2="78" y2="62" stroke="#111" stroke-width="1"/>
          <text x="72" y="74" font-family="Georgia, serif" font-size="12" text-anchor="middle" fill="#111">5</text>
          <text x="72" y="142" font-family="Georgia, serif" font-style="italic" font-size="13" text-anchor="middle" fill="#111">p</text>

          <!-- Second level branches from A -->
          <line x1="152" y1="50" x2="255" y2="22" stroke="#111" stroke-width="1.4"/>
          <line x1="152" y1="50" x2="255" y2="78" stroke="#111" stroke-width="1.4"/>
          <text x="262" y="27" font-family="Georgia, serif" font-style="italic" font-size="14" fill="#111">B</text>
          <text x="262" y="83" font-family="Georgia, serif" font-style="italic" font-size="14" fill="#111">B′</text>
          <!-- Probabilities from A -->
          <text x="202" y="18" font-family="Georgia, serif" font-size="12" text-anchor="middle" fill="#111">1</text>
          <line x1="196" y1="22" x2="208" y2="22" stroke="#111" stroke-width="1"/>
          <text x="202" y="34" font-family="Georgia, serif" font-size="12" text-anchor="middle" fill="#111">4</text>

          <text x="202" y="74" font-family="Georgia, serif" font-size="12" text-anchor="middle" fill="#111">3</text>
          <line x1="196" y1="78" x2="208" y2="78" stroke="#111" stroke-width="1"/>
          <text x="202" y="90" font-family="Georgia, serif" font-size="12" text-anchor="middle" fill="#111">4</text>

          <!-- Second level branches from A' -->
          <line x1="152" y1="150" x2="255" y2="122" stroke="#111" stroke-width="1.4"/>
          <line x1="152" y1="150" x2="255" y2="178" stroke="#111" stroke-width="1.4"/>
          <text x="262" y="127" font-family="Georgia, serif" font-style="italic" font-size="14" fill="#111">B</text>
          <text x="262" y="183" font-family="Georgia, serif" font-style="italic" font-size="14" fill="#111">B′</text>
          <!-- Probabilities from A' -->
          <text x="202" y="118" font-family="Georgia, serif" font-size="12" text-anchor="middle" fill="#111">3</text>
          <line x1="196" y1="122" x2="208" y2="122" stroke="#111" stroke-width="1"/>
          <text x="202" y="134" font-family="Georgia, serif" font-size="12" text-anchor="middle" fill="#111">8</text>

          <text x="202" y="174" font-family="Georgia, serif" font-size="12" text-anchor="middle" fill="#111">5</text>
          <line x1="196" y1="178" x2="208" y2="178" stroke="#111" stroke-width="1"/>
          <text x="202" y="190" font-family="Georgia, serif" font-size="12" text-anchor="middle" fill="#111">8</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> el valor de $p$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> $\\text{P}(B)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> $\\text{P}(A' \\mid B)$.</div>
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
