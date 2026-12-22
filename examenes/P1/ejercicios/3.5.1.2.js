import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.1. Longitud de arco",
    titulo: "Longitud de arco y trigonometría en semicírculo",
    tipo: 1,
    puntos: 5,
    traza: "2024MAYAISL01-TZ1-11"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama muestra un semicírculo de centro $\\text{O}$ y diámetro $\\text{PQ}$. También se muestra un rectángulo $\\text{OABC}$, tal que $\\text{AB} = 8$ y $\\text{OA} = 5$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">diagrama no dibujado a escala</div>
        <svg width="360" height="190" viewBox="0 0 360 190" xmlns="http://www.w3.org/2000/svg">
          <!-- Centro O = (180, 160), Radio R = 135 -->
          <!-- Semicírculo PQ -->
          <path d="M 45,160 A 135,135 0 0 1 315,160 Z" fill="none" stroke="#111" stroke-width="1.4"/>
          <!-- Rectángulo OABC: B está en el semicírculo. Escala: 8->114.5, 5->71.5 (hipot=135) -->
          <rect x="65.5" y="88.5" width="114.5" height="71.5" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Ángulo recto en O -->
          <rect x="168" y="148" width="12" height="12" fill="none" stroke="#111" stroke-width="1"/>
          <!-- Puntos -->
          <circle cx="180" cy="160" r="2.3" fill="#111"/>
          <circle cx="180" cy="88.5" r="2.3" fill="#111"/>
          <circle cx="65.5" cy="88.5" r="2.3" fill="#111"/>
          <!-- Etiquetas -->
          <text x="34" y="172" font-family="Georgia, serif" font-size="13">P</text>
          <text x="61" y="176" font-family="Georgia, serif" font-size="13">C</text>
          <text x="176" y="176" font-family="Georgia, serif" font-size="13">O</text>
          <text x="318" y="172" font-family="Georgia, serif" font-size="13">Q</text>
          <text x="52" y="85" font-family="Georgia, serif" font-size="13">B</text>
          <text x="184" y="85" font-family="Georgia, serif" font-size="13">A</text>
          <text x="122" y="82" font-family="Georgia, serif" font-size="13" text-anchor="middle">8</text>
          <text x="188" y="128" font-family="Georgia, serif" font-size="13">5</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><strong>Halle</strong> la longitud del arco $\\text{BQ}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Radio $r = \\text{OB} = \\sqrt{8^2 + 5^2} = \\sqrt{89} \\approx 9.43398\\dots$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1)</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$\\widehat{\\text{BOC}} = \\arctan\\left(\\dfrac{5}{8}\\right) = 0.558599\\dots\\text{ rad} \\quad (32.005^\\circ)$</span><span style="font-weight:700; white-space:nowrap;">(M1)</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$\\widehat{\\text{BOQ}} = \\pi - 0.558599\\dots = 2.58299\\dots\\text{ rad} \\quad (147.995^\\circ)$</span><span style="font-weight:700; white-space:nowrap;">(A1)</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Longitud del arco $\\text{BQ} = \\sqrt{89} \\times 2.58299\\dots = 24.4 \\quad (24.3679\\dots)$</span><span style="font-weight:700; white-space:nowrap;">A1 [5]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
