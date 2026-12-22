import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.1. Longitud de arco",
    titulo: "Longitud de arco, cuerda y perímetro de segmento",
    tipo: 1,
    puntos: 7,
    traza: "2014NOVMSL02-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente figura muestra un círculo de centro $\\text{O}$ y radio $8\\text{ cm}$.</p>
    <div class="figura">
      <div class="nota-diagrama">la figura no está dibujada a escala</div>
      <svg width="260" height="190" viewBox="0 0 260 190" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;">
        <!-- Círculo centro (120, 98), radio 74 -->
        <!-- A en ángulo 82°: (130.3, 24.7), B en ángulo 13°: (192.1, 81.4) -> diferencia ≈ 69° ≈ 1.2 rad -->
        <!-- Segmento circular sombreado ACB -->
        <path d="M 130.3,24.7 A 74,74 0 0 1 192.1,81.4 L 130.3,24.7 Z" fill="#cbd5e1" stroke="#111" stroke-width="1.2"/>
        <circle cx="120" cy="98" r="74" fill="none" stroke="#111" stroke-width="1.5"/>
        <!-- Radios OA y OB -->
        <line x1="120" y1="98" x2="130.3" y2="24.7" stroke="#111" stroke-width="1.3"/>
        <line x1="120" y1="98" x2="192.1" y2="81.4" stroke="#111" stroke-width="1.3"/>
        <!-- Arco del ángulo 1.2 rad -->
        <path d="M 123,76 A 22,22 0 0 1 141.4,93" fill="none" stroke="#111" stroke-width="1.1"/>
        <!-- Etiquetas -->
        <text x="106" y="109" font-family="Georgia, serif" font-size="13">O</text>
        <text x="128" y="18" font-family="Georgia, serif" font-size="13">A</text>
        <text x="197" y="85" font-family="Georgia, serif" font-size="13">B</text>
        <text x="174" y="46" font-family="Georgia, serif" font-size="13">C</text>
        <text x="125" y="92" font-family="Georgia, serif" font-size="12">1.2</text>
        <text x="155" y="104" font-family="Georgia, serif" font-size="13">8</text>
      </svg>
    </div>
    <p>Los puntos $\\text{A}$, $\\text{B}$ y $\\text{C}$ pertenecen a la circunferencia del círculo, y $\\text{A}\\hat{\\text{O}}\\text{B} = 1.2\\text{ radianes}$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong> la longitud del arco $\\text{ACB}$.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Halle</strong> $\\text{AB}$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(c) <strong>A partir de lo anterior, halle</strong> el perímetro del segmento circular sombreado $\\text{ABC}$.</div>
      <div class="inciso-puntos">[2]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="9" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $l = 1.2 \\times 8 = 9.6\\text{ cm}$</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Teorema del coseno: $\\text{AB}^2 = 8^2 + 8^2 - 2(8)(8)\\cos(1.2) \\implies \\text{AB} = 9.03\\text{ cm}$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1) A1 N2 [3]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Perímetro $= 9.6 + 9.034\\dots = 18.6\\text{ cm}$</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 N2 [2]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
