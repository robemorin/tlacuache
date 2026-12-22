import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Sector circular y triángulo rectángulo en círculo",
    tipo: 1,
    puntos: 8,
    traza: "2013MAYMSL02-TZ2-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente figura muestra un círculo de centro $\\text{O}$ y radio $r\\text{ cm}$.</p>
      <div class="figura-centro">
        <svg width="220" height="200" viewBox="0 0 220 200" aria-label="Círculo de centro O">
          <!-- Sector sombreado OAB menos triángulo OBC = región CBA -->
          <path d="M 113.6,100 L 180,100 A 80,80 0 0 0 113.6,21.2 Z" fill="#cbd5e1" stroke="none"/>
          <circle cx="100" cy="100" r="80" fill="none" stroke="#111" stroke-width="1.5"/>
          <line x1="100" y1="100" x2="180" y2="100" stroke="#111" stroke-width="1.5"/>
          <line x1="100" y1="100" x2="113.6" y2="21.2" stroke="#111" stroke-width="1.5"/>
          <line x1="113.6" y1="21.2" x2="113.6" y2="100" stroke="#111" stroke-width="1.5"/>
          <!-- Ángulo recto en C -->
          <polyline points="113.6,92 105.6,92 105.6,100" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Arco 1.4 rad -->
          <path d="M 118,100 A 18,18 0 0 0 103.1,82.3" fill="none" stroke="#111" stroke-width="1.1"/>
          <circle cx="100" cy="100" r="2.2" fill="#111"/>
          <text x="86" y="106" font-family="Georgia, serif" font-size="13">O</text>
          <text x="184" y="104" font-family="Georgia, serif" font-size="13">A</text>
          <text x="112" y="16" font-family="Georgia, serif" font-size="13">B</text>
          <text x="111" y="114" font-family="Georgia, serif" font-size="13">C</text>
          <text x="95" y="60" font-family="Georgia, serif" font-size="12" font-style="italic">r</text>
          <text x="118" y="92" font-family="Georgia, serif" font-size="11">1.4</text>
        </svg>
        <div class="nota-escala">la figura no está<br>dibujada a escala</div>
      </div>
      <p>
        Los puntos $\\text{A}$ y $\\text{B}$ pertenecen a la circunferencia, y $\\text{A}\\hat{\\text{O}}\\text{B} = 1.4$ radianes. El punto $\\text{C}$ está situado sobre $[\\text{OA}]$ de modo tal que $\\text{B}\\hat{\\text{C}}\\text{O} = \\dfrac{\\pi}{2}$ radianes.
      </p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Compruebe</strong> que $\\text{OC} = r\\cos 1.4$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) El área de la región sombreada es igual a $25\\text{ cm}^2$. <strong>Halle</strong> el valor de $r$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[7]</div>
      </div>
      <div class="respuesta-caja">
        <tlacuache-renglon n="10" color="#94a3b8"></tlacuache-renglon>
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
