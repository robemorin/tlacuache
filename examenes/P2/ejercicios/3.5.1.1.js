import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.1. Longitud de arco",
    titulo: "Longitud de arco, perímetro y área de sector circular",
    tipo: 1,
    puntos: 6,
    traza: "2014MAYMSL02-TZ2-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente figura muestra un círculo de centro $\\text{O}$ y radio $5\\text{ cm}$.</p>
    <div class="figura">
      <div class="nota-diagrama">la figura no está dibujada a escala</div>
      <svg width="260" height="190" viewBox="0 0 260 190" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;">
        <!-- Círculo centro (115, 95), radio 75 -->
        <!-- Sector sombreado desde ángulo 0° hasta 40° (0.7 rad ≈ 40.1°): C=(190,95), A=(172.4,46.7) -->
        <path d="M 115,95 L 190,95 A 75,75 0 0 0 172.4,46.7 Z" fill="#cbd5e1" stroke="#111" stroke-width="1.4"/>
        <circle cx="115" cy="95" r="75" fill="none" stroke="#111" stroke-width="1.5"/>
        <!-- Arco del ángulo 0.7 rad -->
        <path d="M 137,95 A 22,22 0 0 0 131.8,80.8" fill="none" stroke="#111" stroke-width="1.1"/>
        <!-- Puntos O, A, B, C -->
        <circle cx="115" cy="95" r="2.2" fill="#111"/>
        <circle cx="172.4" cy="46.7" r="2.2" fill="#111"/>
        <circle cx="185.5" cy="69.3" r="2.2" fill="#111"/>
        <circle cx="190" cy="95" r="2.2" fill="#111"/>
        <!-- Etiquetas -->
        <text x="100" y="99" font-family="Georgia, serif" font-size="13">O</text>
        <text x="176" y="42" font-family="Georgia, serif" font-size="13">A</text>
        <text x="193" y="72" font-family="Georgia, serif" font-size="13">B</text>
        <text x="196" y="99" font-family="Georgia, serif" font-size="13">C</text>
        <text x="137" y="69" font-family="Georgia, serif" font-size="13">5</text>
        <text x="142" y="91" font-family="Georgia, serif" font-size="12">0.7</text>
      </svg>
    </div>
    <p>Los puntos $\\text{A}$, $\\text{B}$ y $\\text{C}$ pertenecen a la circunferencia, y $\\text{A}\\hat{\\text{O}}\\text{C} = 0.7\\text{ radianes}$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a)</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(i) <strong>Halle</strong> la longitud del arco $\\text{ABC}$.</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) <strong>Halle</strong> el perímetro del sector circular sombreado.</div>
      <div class="inciso-puntos">[4]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Halle</strong> el área del sector circular sombreado.</div>
      <div class="inciso-puntos">[2]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) (i) Sustitución correcta en la fórmula de longitud de arco: $0.7 \\times 5$</span><span style="font-weight:700; white-space:nowrap;">(A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Longitud del arco $= 3.5\\text{ cm}$</span><span style="font-weight:700; white-space:nowrap;">A1 N2</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(ii) Enfoque válido: $3.5 + 5 + 5$</span><span style="font-weight:700; white-space:nowrap;">(M1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Perímetro $= 13.5\\text{ cm}$</span><span style="font-weight:700; white-space:nowrap;">A1 N2 [4]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Sustitución correcta en la fórmula de área: $\\frac{1}{2}(0.7)(5)^2$</span><span style="font-weight:700; white-space:nowrap;">(A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Área $= 8.75\\text{ cm}^2$</span><span style="font-weight:700; white-space:nowrap;">A1 N2 [2]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
