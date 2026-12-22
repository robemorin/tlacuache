import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.2. Regla del seno",
    titulo: "Regla del seno y área de un triángulo oblicuángulo",
    tipo: 1,
    puntos: 6,
    traza: "2017NOVMSL02-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente figura muestra un triángulo $\\text{ABC}$.</p>
    <div class="no-escala">la figura no está dibujada a escala</div>
    <div class="figura-box">
      <svg width="360" height="145" viewBox="0 0 360 145" xmlns="http://www.w3.org/2000/svg">
        <polygon points="40,120 320,120 110,25" fill="none" stroke="#111" stroke-width="1.6"/>
        <!-- Arco en A (50 deg) -->
        <path d="M 75,120 A 35,35 0 0,0 62,92" fill="none" stroke="#111" stroke-width="1.1"/>
        <!-- Arco en C (112 deg) -->
        <path d="M 96,44 A 24,24 0 0,0 132,35" fill="none" stroke="#111" stroke-width="1.1"/>
        <text x="26" y="124" font-family="Georgia, serif" font-size="14">A</text>
        <text x="326" y="124" font-family="Georgia, serif" font-size="14">B</text>
        <text x="106" y="18" font-family="Georgia, serif" font-size="14">C</text>
        <text x="72" y="114" font-family="Georgia, serif" font-size="13">50°</text>
        <text x="103" y="45" font-family="Georgia, serif" font-size="13">112°</text>
        <text x="176" y="138" font-family="Georgia, serif" font-size="13">5</text>
      </svg>
    </div>
    <p style="text-align:center;">$\\text{AB} = 5\\text{ cm}$, $\\text{C}\\hat{\\text{A}}\\text{B} = 50^\\circ$ y $\\text{A}\\hat{\\text{C}}\\text{B} = 112^\\circ$</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $\\text{BC}$.</div>
      <div class="apartado-pts">[3]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el área del triángulo $\\text{ABC}$.</div>
      <div class="apartado-pts">[3]</div>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="12" color="gray" alto="26"></tlacuache-renglon>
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
