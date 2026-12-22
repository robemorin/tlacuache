import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Longitud de arco y área entre sectores concéntricos",
    tipo: 1,
    puntos: 6,
    traza: "2010NOVMSL01-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La figura muestra dos círculos concéntricos con centro en $\\text{O}$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="260" height="230" viewBox="0 0 260 230" aria-label="Dos círculos concéntricos con centro O y sector anular sombreado">
          <!-- Shaded annular sector between angles 12 deg and 72 deg (clockwise from +x, i.e., 60 deg = pi/3) -->
          <!-- Center (125, 115), R=95, r=74 -->
          <!-- Angle 1: 10 deg -> cos=0.9848, sin=0.1736 => outer (218.6, 131.5), inner (197.9, 127.8) -->
          <!-- Angle 2: 70 deg -> cos=0.3420, sin=0.9397 => outer (157.5, 204.3), inner (150.3, 184.5) -->
          <path d="M 197.9 127.8 L 218.6 131.5 A 95 95 0 0 1 157.5 204.3 L 150.3 184.5 A 74 74 0 0 0 197.9 127.8 Z" fill="#b8b8b8" stroke="none"/>
          <!-- Outer and inner circles -->
          <circle cx="125" cy="115" r="95" fill="none" stroke="#111" stroke-width="1.5"/>
          <circle cx="125" cy="115" r="74" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Radii OA and OB -->
          <line x1="125" y1="115" x2="218.6" y2="131.5" stroke="#111" stroke-width="1.3"/>
          <line x1="125" y1="115" x2="157.5" y2="204.3" stroke="#111" stroke-width="1.3"/>
          <!-- Angle arc -->
          <path d="M 150.6 119.5 A 26 26 0 0 1 133.9 139.4" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Center dot -->
          <circle cx="125" cy="115" r="2.2" fill="#111"/>
          <!-- Labels -->
          <text x="111" y="114" font-family="Georgia, serif" font-size="13" fill="#111">O</text>
          <text x="224" y="136" font-family="Georgia, serif" font-size="13" fill="#111">A</text>
          <text x="160" y="218" font-family="Georgia, serif" font-size="13" fill="#111">B</text>
          <text x="206" y="182" font-family="Georgia, serif" font-size="13" fill="#111">C</text>
          <!-- Radius labels 8 and 10 -->
          <text x="160" y="118" font-family="Georgia, serif" font-size="12" fill="#111">8</text>
          <text x="128" y="168" font-family="Georgia, serif" font-size="12" fill="#111">10</text>
          <!-- Angle label pi/3 -->
          <text x="155" y="139" font-family="Georgia, serif" font-size="12" text-anchor="middle" fill="#111">π</text>
          <line x1="149" y1="143" x2="161" y2="143" stroke="#111" stroke-width="1"/>
          <text x="155" y="155" font-family="Georgia, serif" font-size="12" text-anchor="middle" fill="#111">3</text>
        </svg>
      </div>
      <p>El círculo pequeño tiene un radio de $8\\text{ cm}$ y el círculo grande tiene un radio de $10\\text{ cm}$. Los puntos $\\text{A}$, $\\text{B}$ y $\\text{C}$ están situados sobre la circunferencia del círculo grande, de tal forma que $\\text{A}\\hat{\\text{O}}\\text{B}$ es igual a $\\dfrac{\\pi}{3}$ radianes.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la longitud del arco $\\text{ACB}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el área de la región sombreada.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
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
