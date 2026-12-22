import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Radio a partir de área de sector y longitud de arco",
    tipo: 1,
    puntos: 7,
    traza: "2018MAYMSL01-TZ2-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente figura muestra una circunferencia de centro $\\text{O}$ y radio $r\\text{ cm}$.</p>
    <div class="no-escala">la figura no está dibujada a escala</div>
    <div class="figura-box">
      <svg width="210" height="175" viewBox="0 0 210 175" xmlns="http://www.w3.org/2000/svg">
        <!-- Circunferencia centro (105,88), radio 70 -->
        <circle cx="105" cy="88" r="70" fill="none" stroke="#111" stroke-width="1.4"/>
        <!-- Sector sombreado AOB: B en (125,21), A en (171,65) -->
        <path d="M 105,88 L 125,21 A 70,70 0 0,1 171,65 Z" fill="#a8adb5" stroke="#111" stroke-width="1.3"/>
        <text x="91" y="96" font-family="Georgia, serif" font-size="13">O</text>
        <text x="124" y="16" font-family="Georgia, serif" font-size="13">B</text>
        <text x="176" y="68" font-family="Georgia, serif" font-size="13">A</text>
        <text x="115" y="75" font-family="Georgia, serif" font-style="italic" font-size="13">θ</text>
        <text x="142" y="88" font-family="Georgia, serif" font-style="italic" font-size="13">r</text>
      </svg>
    </div>
    <p>Los puntos $\\text{A}$ y $\\text{B}$ están situados en la circunferencia, y $\\text{A}\\hat{\\text{O}}\\text{B} = \\theta$. El área del sector sombreado $\\text{AOB}$ es $12\\text{ cm}^2$ y la longitud del arco $\\text{AB}$ es $6\\text{ cm}$.</p>
    <p><strong>Halle</strong> el valor de $r$.</p>

    <div class="respuesta-box">
      <tlacuache-renglon n="11" color="gray" alto="26"></tlacuache-renglon>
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
