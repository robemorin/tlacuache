import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Longitud de arco, sectores circulares y regla del coseno",
    tipo: 1,
    puntos: 15,
    traza: "2010MAYMSL02-TZ2-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">
        <h3>SECCIÓN B</h3>
        <p><strong>${i}.</strong> Conteste todas las preguntas en las hojas de respuestas provistas. Empiece una página nueva para cada respuesta.</p>
      </div>
      <div class="nota-seccion-b"><strong>NO</strong> escriba en esta página.</div>
      <p>La siguiente figura muestra una circunferencia de centro $\\text{O}$ y radio $8\\text{ cm}$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg viewBox="0 0 360 270" width="340" height="255" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 12px;">
          <!-- Centro O=(165,135), radio R=80 -->
          <!-- A=(85,135) [180°], F=(245,135) [0°], C=(116.5,71.4) [127.3°], E=(224.8,81.9) [41.6°] -->
          <!-- Segmento circular sombreado ABC -->
          <path d="M 85 135 A 80 80 0 0 1 116.5 71.4 L 85 135 Z" fill="#d1d5db" stroke="none"/>
          <!-- Ejes -->
          <line x1="50" y1="135" x2="290" y2="135" stroke="#111" stroke-width="1"/>
          <polyline points="283,131 290,135 283,139" fill="none" stroke="#111" stroke-width="1"/>
          <line x1="165" y1="245" x2="165" y2="22" stroke="#111" stroke-width="1"/>
          <polyline points="161,29 165,22 169,29" fill="none" stroke="#111" stroke-width="1"/>
          <text x="157" y="18" font-style="italic">y</text>
          <text x="292" y="145" font-style="italic">x</text>
          <!-- Marcas de ejes (-10 y 10 en R=100) -->
          <line x1="65" y1="135" x2="65" y2="130" stroke="#111" stroke-width="1"/>
          <text x="54" y="149" font-size="11">−10</text>
          <line x1="265" y1="135" x2="265" y2="130" stroke="#111" stroke-width="1"/>
          <text x="259" y="149" font-size="11">10</text>
          <line x1="165" y1="35" x2="170" y2="35" stroke="#111" stroke-width="1"/>
          <text x="147" y="39" font-size="11">10</text>
          <line x1="165" y1="235" x2="170" y2="235" stroke="#111" stroke-width="1"/>
          <text x="142" y="239" font-size="11">−10</text>
          <!-- Circunferencia -->
          <circle cx="165" cy="135" r="80" fill="none" stroke="#111" stroke-width="1.4"/>
          <!-- Segmentos -->
          <line x1="85" y1="135" x2="116.5" y2="71.4" stroke="#111" stroke-width="1.2"/>
          <line x1="165" y1="135" x2="116.5" y2="71.4" stroke="#111" stroke-width="1.2"/>
          <line x1="116.5" y1="71.4" x2="224.8" y2="81.9" stroke="#111" stroke-width="1.2"/>
          <line x1="165" y1="135" x2="224.8" y2="81.9" stroke="#111" stroke-width="1.2"/>
          <line x1="224.8" y1="81.9" x2="245" y2="135" stroke="#111" stroke-width="1.2"/>
          <!-- Etiquetas de puntos -->
          <text x="73" y="131" font-family="Arial, sans-serif">A</text>
          <circle cx="94.5" cy="97.2" r="1.8" fill="#111"/>
          <text x="81" y="96" font-family="Arial, sans-serif">B</text>
          <text x="106" y="66" font-family="Arial, sans-serif">C</text>
          <circle cx="151" cy="56.2" r="1.8" fill="#111"/>
          <text x="146" y="51" font-family="Arial, sans-serif">D</text>
          <text x="228" y="80" font-family="Arial, sans-serif">E</text>
          <text x="248" y="131" font-family="Arial, sans-serif">F</text>
          <text x="153" y="148" font-family="Arial, sans-serif">O</text>
          <text x="196" y="120" font-family="Georgia, serif">8</text>
        </svg>
      </div>
      <p>Los puntos $\\text{A}, \\text{B}, \\text{C}, \\text{D}, \\text{E}$ y $\\text{F}$ pertenecen a la circunferencia, y $[\\text{AF}]$ es un diámetro. La longitud del arco $\\text{ABC}$ es de $6\\text{ cm}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el valor del ángulo $\\text{A}\\widehat{\\text{O}}\\text{C}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>A partir de lo anterior</strong>, <strong>halle</strong> el área de la región sombreada.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>
      <p>El área del sector circular $\\text{OCDE}$ es de $45\\text{ cm}^2$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor del ángulo $\\text{C}\\widehat{\\text{O}}\\text{E}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> $\\text{EF}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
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
