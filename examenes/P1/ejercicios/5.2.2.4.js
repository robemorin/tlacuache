import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.2. Cálculo diferencial",
    seccion: "5.2.2. La derivada como gradiente y tasa de cambio instantánea",
    titulo: "Derivada y razón de cambio instantánea (Terrón de azúcar)",
    tipo: 1,
    puntos: 8,
    traza: "2024MAYAISL01-TZ1-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Kyungyoon investiga la razón a la que se disuelve un terrón cúbico de azúcar en café caliente. Inicialmente, el cubo tiene aristas de $10\\text{ mm}$ de longitud. Esta información se ilustra en el siguiente diagrama.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">diagrama no dibujado a escala</div>
        <svg width="260" height="175" viewBox="0 0 260 175" xmlns="http://www.w3.org/2000/svg">
          <!-- Cubo isométrico -->
          <!-- Cara superior -->
          <polygon points="120,25 190,48 120,71 50,48" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Aristas verticales visibles -->
          <line x1="50" y1="48" x2="50" y2="123" stroke="#111" stroke-width="1.3"/>
          <line x1="120" y1="71" x2="120" y2="146" stroke="#111" stroke-width="1.3"/>
          <line x1="190" y1="48" x2="190" y2="123" stroke="#111" stroke-width="1.3"/>
          <!-- Aristas inferiores visibles -->
          <line x1="50" y1="123" x2="120" y2="146" stroke="#111" stroke-width="1.3"/>
          <line x1="120" y1="146" x2="190" y2="123" stroke="#111" stroke-width="1.3"/>
          <!-- Aristas ocultas (discontinuas) -->
          <line x1="120" y1="25" x2="120" y2="100" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="50" y1="123" x2="120" y2="100" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="190" y1="123" x2="120" y2="100" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <!-- Cotas -->
          <line x1="204" y1="48" x2="204" y2="123" stroke="#111" stroke-width="0.9"/>
          <line x1="199" y1="48" x2="209" y2="48" stroke="#111" stroke-width="0.9"/>
          <line x1="199" y1="123" x2="209" y2="123" stroke="#111" stroke-width="0.9"/>
          <text x="212" y="90" font-family="Georgia, serif" font-size="12">10 mm</text>
          <text x="58" y="156" font-family="Georgia, serif" font-size="12">10 mm</text>
          <text x="155" y="156" font-family="Georgia, serif" font-size="12">10 mm</text>
        </svg>
      </div>
      <p>Kyungyoon predice que, a medida que el terrón de azúcar se disuelve, la longitud de cada arista disminuirá a una razón constante de $0.2\\text{ mm}$ por segundo.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) De acuerdo con este modelo, <strong>halle</strong>:
          <div class="subapartado">(i) la longitud de una arista del terrón de azúcar, $20$ segundos después de colocarlo en el café caliente.</div>
          <div class="subapartado">(ii) el volumen del terrón de azúcar, $20$ segundos después de colocarlo en el café caliente.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>Sea la función $V(t)$ el volumen del terrón de azúcar, en $\\text{mm}^3$, $t$ segundos después de colocarlo en el café caliente. $V(t)$ viene dada por</p>
      $$V(t) = 1000 - 60t + 1.2t^2 - 0.008t^3, \\quad \\text{para } 0 \\le t \\le 50.$$
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> $V'(t)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la razón de cambio del volumen del terrón de azúcar en $t = 20$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Indique</strong> una razón por la cual la longitud de la arista del cubo podría no disminuir siempre a una razón constante.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="16" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(i) $10 - 0.2(20) = 6\\text{ mm}$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(ii) $6^3 = 216\\text{ mm}^3$</span><span style="font-weight:700; white-space:nowrap;">A1 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $V'(t) = -60 + 2.4t - 0.024t^2$</span><span style="font-weight:700; white-space:nowrap;">A1 A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) $V'(20) = -60 + 2.4(20) - 0.024(20)^2 = -21.6\\text{ mm}^3\\text{ s}^{-1}$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(d) El café se enfría con el tiempo (o el café se satura de azúcar, o el cubo pierde su forma cúbica / cambia su área superficial al disolverse).</span><span style="font-weight:700; white-space:nowrap;">R1 [1]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
