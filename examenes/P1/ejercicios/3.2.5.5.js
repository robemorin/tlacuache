import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.5. Ángulos de elevación y depresión",
    titulo: "Ángulos de elevación y depresión con globo aerostático",
    tipo: 1,
    puntos: 6,
    traza: "2023MAYAISL01-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Dos observadores avistan al mismo tiempo el punto $\\text{H}$ de un globo aerostático. Un observador está en la azotea de un edificio vertical que mide $156\\text{ metros}$ de altura. El otro observador está en la base del edificio.</p>
      <p>El ángulo de elevación desde el punto $\\text{A}$ (en la azotea del edificio) hasta $\\text{H}$ es de $40^\\circ$, y el ángulo de elevación desde el punto $\\text{B}$ (en la base del edificio) hasta $\\text{H}$ es de $57^\\circ$. El punto $\\text{X}$ es el suelo directamente debajo del punto $\\text{H}$. Esta información se muestra en el diagrama.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">el diagrama no está a escala</div>
        <svg width="380" height="270" viewBox="0 0 380 270" xmlns="http://www.w3.org/2000/svg">
          <!-- Edificio -->
          <rect x="85" y="140" width="60" height="105" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/>
          <rect x="95" y="152" width="14" height="16" fill="#fff" stroke="#111" stroke-width="1"/>
          <rect x="121" y="152" width="14" height="16" fill="#fff" stroke="#111" stroke-width="1"/>
          <rect x="95" y="182" width="14" height="16" fill="#fff" stroke="#111" stroke-width="1"/>
          <rect x="121" y="182" width="14" height="16" fill="#fff" stroke="#111" stroke-width="1"/>
          <rect x="108" y="218" width="14" height="27" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <!-- Cota 156 -->
          <line x1="70" y1="140" x2="70" y2="245" stroke="#111" stroke-width="1"/>
          <polygon points="70,140 67,147 73,147" fill="#111"/>
          <polygon points="70,245 67,238 73,238" fill="#111"/>
          <text x="54" y="197" font-family="Georgia, serif" font-size="13" text-anchor="middle">156</text>
          <!-- Globo aerostático simple -->
          <ellipse cx="300" cy="40" rx="22" ry="26" fill="#cbd5e1" stroke="#111" stroke-width="1.4"/>
          <path d="M 290 64 L 296 76 L 304 76 L 310 64" fill="none" stroke="#111" stroke-width="1.2"/>
          <rect x="295" y="76" width="10" height="8" fill="#94a3b8" stroke="#111" stroke-width="1"/>
          <!-- Triángulos y líneas -->
          <line x1="145" y1="245" x2="300" y2="245" stroke="#111" stroke-width="1.5"/>
          <line x1="300" y1="84" x2="300" y2="245" stroke="#111" stroke-width="1.5"/>
          <line x1="145" y1="245" x2="300" y2="84" stroke="#111" stroke-width="1.5"/>
          <line x1="145" y1="140" x2="300" y2="84" stroke="#111" stroke-width="1.5"/>
          <!-- Horizontal punteada desde A -->
          <line x1="145" y1="140" x2="215" y2="140" stroke="#111" stroke-width="1" stroke-dasharray="5,4"/>
          <!-- Ángulo recto en X -->
          <polyline points="288,245 288,233 300,233" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Arco 40° en A -->
          <path d="M 188 140 A 43 43 0 0 0 185 125" fill="none" stroke="#111" stroke-width="1.1"/>
          <text x="195" y="135" font-family="Georgia, serif" font-size="12">40°</text>
          <!-- Arco 57° en B -->
          <path d="M 183 245 A 38 38 0 0 0 172 217" fill="none" stroke="#111" stroke-width="1.1"/>
          <text x="190" y="236" font-family="Georgia, serif" font-size="12">57°</text>
          <!-- Puntos -->
          <circle cx="145" cy="140" r="2.5" fill="#111"/>
          <circle cx="145" cy="245" r="2.5" fill="#111"/>
          <circle cx="300" cy="84" r="2.5" fill="#111"/>
          <circle cx="300" cy="245" r="2.5" fill="#111"/>
          <!-- Etiquetas -->
          <text x="135" y="133" font-family="Georgia, serif" font-size="14">A</text>
          <text x="145" y="262" font-family="Georgia, serif" font-size="14" text-anchor="middle">B</text>
          <text x="312" y="88" font-family="Georgia, serif" font-size="14">H</text>
          <text x="305" y="262" font-family="Georgia, serif" font-size="14">X</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la medida del ángulo $\\text{A}\\widehat{\\text{H}}\\text{B}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> la distancia desde el punto $\\text{B}$ hasta el punto $\\text{H}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>El globo aerostático permanece a una altura constante mientras se aleja del edificio.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Describa</strong>, con palabras, el cambio en el ángulo de depresión desde el punto $\\text{H}$ hasta el punto $\\text{B}$ a medida que aumenta la distancia horizontal entre el globo y el edificio.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="18" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $\\text{A}\\widehat{\\text{H}}\\text{B} = 57^\\circ - 40^\\circ = 17^\\circ$ (o $180^\\circ - (33^\\circ + 130^\\circ) = 17^\\circ$)</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Teorema del seno: $\\dfrac{\\text{BH}}{\\sin 130^\\circ} = \\dfrac{156}{\\sin 17^\\circ} \\Rightarrow \\text{BH} = 409\\text{ m} \\quad (408.736\\dots)$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1) A1 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) El ángulo de depresión desde el globo aerostático disminuye a medida que aumenta la distancia horizontal.</span><span style="font-weight:700; white-space:nowrap;">A1 [1]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
