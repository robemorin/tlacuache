import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.1. Longitud de arco",
    titulo: "Regla del seno, coseno y longitud de arco en círculo",
    tipo: 1,
    puntos: 14,
    traza: "2013NOVMSL02-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere un círculo de centro $\\text{O}$ y radio $7\\text{ cm}$. El triángulo $\\text{ABC}$ se dibuja de tal modo que sus vértices están sobre la circunferencia del círculo.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="260" height="240" viewBox="0 0 260 240" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
          <!-- Círculo centro (130, 120), radio 95 -->
          <circle cx="130" cy="120" r="95" fill="none" stroke="#111" stroke-width="1.4"/>
          <!-- Vértices: B(110, 27), A(68, 192), C(221, 148) -->
          <polygon points="110,27 68,192 221,148" fill="none" stroke="#111" stroke-width="1.4"/>
          <!-- Radio OB discontinuo -->
          <line x1="130" y1="120" x2="110" y2="27" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/>
          <circle cx="130" cy="120" r="2" fill="#111"/>
          <!-- Arco ángulo en C -->
          <path d="M 197,155 A 25 25 0 0 1 203,130" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Etiquetas -->
          <text x="105" y="20">B</text>
          <text x="55" y="204">A</text>
          <text x="227" y="153">C</text>
          <text x="128" y="136">O</text>
          <text x="123" y="78">7</text>
          <text x="58" y="108">12.2</text>
          <text x="168" y="78">10.4</text>
          <text x="172" y="148" font-size="11">1.058</text>
        </svg>
      </div>
      <p style="text-align:center;">$\\text{AB} = 12.2\\text{ cm}$, $\\text{BC} = 10.4\\text{ cm}$ y $\\text{A}\\widehat{\\text{C}}\\text{B} = 1.058\\text{ radianes}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $\\text{B}\\widehat{\\text{A}}\\text{C}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> $\\text{AC}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) A partir de lo anterior o de cualquier otro modo, <strong>halle</strong> la longitud del arco $\\text{ABC}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) Teorema del seno: $\\dfrac{\\sin \\text{B}\\widehat{\\text{A}}\\text{C}}{10.4} = \\dfrac{\\sin 1.058}{12.2} \\implies \\text{B}\\widehat{\\text{A}}\\text{C} = 0.837$</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) A1 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $\\text{A}\\widehat{\\text{B}}\\text{C} = \\pi - 1.058 - 0.837 = 1.246$ ($71.4^\\circ$). Por teorema del seno o coseno: $\\text{AC} = \\dfrac{12.2\\sin 1.246}{\\sin 1.058} = 13.3\\text{ cm}$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 (M1) (A1) A1 [5]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) $\\cos\\text{A}\\widehat{\\text{O}}\\text{C} = \\dfrac{7^2 + 7^2 - 13.3^2}{2(7)(7)} \\implies \\text{A}\\widehat{\\text{O}}\\text{C} = 2.492$. Ángulo reflejo $= 2\\pi - 2.492 = 3.79$. Longitud del arco $\\text{ABC} = 7 \\times 3.79 = 26.5\\text{ cm}$</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) (A1) (M1) A1 A1 [6]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
