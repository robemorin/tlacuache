import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.2. Histogramas y diagramas de caja y bigotes",
    titulo: "Diagrama de caja y bigotes: mediana, rango y RIC",
    tipo: 1,
    puntos: 5,
    traza: "2009MAYMSL02-TZ2-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama es un diagrama de caja y bigotes para un conjunto de datos.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="460" height="82" viewBox="0 0 460 82" xmlns="http://www.w3.org/2000/svg">
          <!-- Bigote izquierdo -->
          <line x1="30" y1="20" x2="30" y2="52" stroke="#111" stroke-width="1.6"/>
          <line x1="30" y1="36" x2="80" y2="36" stroke="#111" stroke-width="1.6"/>
          <!-- Caja -->
          <rect x="80" y="20" width="160" height="32" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Mediana -->
          <line x1="144" y1="20" x2="144" y2="52" stroke="#111" stroke-width="1.6"/>
          <!-- Bigote derecho -->
          <line x1="240" y1="36" x2="430" y2="36" stroke="#111" stroke-width="1.6"/>
          <line x1="430" y1="20" x2="430" y2="52" stroke="#111" stroke-width="1.6"/>
          <!-- Etiquetas -->
          <text x="30" y="72" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#111">4</text>
          <text x="80" y="72" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="14" fill="#111">a</text>
          <text x="144" y="72" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#111">18</text>
          <text x="240" y="72" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#111">30</text>
          <text x="430" y="72" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="14" fill="#111">b</text>
        </svg>
      </div>
      <p>El rango intercuartil es $20$ y el rango es $40$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> el valor de la mediana.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) <strong>Halle</strong> el valor de
          <div class="subapartado">(i) $a$;</div>
          <div class="subapartado">(ii) $b$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="respuesta-box">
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
