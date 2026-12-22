import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal: probabilidad y cálculo inverso",
    tipo: 1,
    puntos: 8,
    traza: "2011MAYMSL02-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una variable aleatoria $X$ sigue una distribución normal con media $20$ y varianza $9$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $\\text{P}(X \\le 24.5)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) Sea $\\text{P}(X \\le k) = 0.85$.
          <div class="subapartado">(i) <strong>Represente</strong> esta información en el siguiente diagrama.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="380" height="145" viewBox="0 0 380 145" xmlns="http://www.w3.org/2000/svg">
          <!-- Baseline -->
          <line x1="30" y1="120" x2="350" y2="120" stroke="#111" stroke-width="1.4"/>
          <!-- Mean vertical line -->
          <line x1="190" y1="15" x2="190" y2="120" stroke="#111" stroke-width="1.2"/>
          <!-- Bell curve -->
          <path d="M 45,119 C 95,118 125,95 148,60 C 165,34 176,22 190,22 C 204,22 215,34 232,60 C 255,95 285,118 335,119" fill="none" stroke="#111" stroke-width="1.8"/>
          <!-- Label 20 -->
          <text x="190" y="138" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#111">20</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <div class="subapartado">(ii) <strong>Halle</strong> el valor de $k$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <div class="respuesta-box">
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
