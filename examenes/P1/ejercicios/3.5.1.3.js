import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.1. Longitud de arco",
    titulo: "Longitud de arco y perímetro de sector circular",
    tipo: 1,
    puntos: 5,
    traza: "2015MAYMSL01-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama muestra un círculo de centro $\\text{O}$ y radio $10\\text{ cm}$. Los puntos $\\text{A}$, $\\text{B}$ y $\\text{C}$ pertenecen a la circunferencia.</p>
    <div class="figura">
      <svg width="240" height="185" viewBox="0 0 240 185" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;">
        <!-- Círculo centro (110, 92), radio 72 -->
        <!-- Sector mayor sombreado: A en ángulo 30°: (172.4, 56), B en ángulo -38.8°: (166.1, 137.1) -->
        <path d="M 110,92 L 172.4,56 A 72,72 0 1 0 166.1,137.1 Z" fill="#cbd5e1" stroke="#111" stroke-width="1.3"/>
        <circle cx="110" cy="92" r="72" fill="none" stroke="#111" stroke-width="1.4"/>
        <!-- Arco del ángulo 1.2 rad -->
        <path d="M 130.8,80 A 24,24 0 0 1 128.7,107" fill="none" stroke="#111" stroke-width="1.1"/>
        <!-- Puntos -->
        <circle cx="110" cy="92" r="2" fill="#111"/>
        <circle cx="172.4" cy="56" r="2" fill="#111"/>
        <circle cx="180" cy="108" r="2" fill="#111"/>
        <circle cx="166.1" cy="137.1" r="2" fill="#111"/>
        <!-- Etiquetas -->
        <text x="95" y="96" font-family="Georgia, serif" font-size="13">O</text>
        <text x="178" y="55" font-family="Georgia, serif" font-size="13">A</text>
        <text x="186" y="113" font-family="Georgia, serif" font-size="13">C</text>
        <text x="171" y="148" font-family="Georgia, serif" font-size="13">B</text>
        <text x="132" y="70" font-family="Georgia, serif" font-size="12">10</text>
        <text x="137" y="98" font-family="Georgia, serif" font-size="12">1.2</text>
      </svg>
    </div>
    <p>El ángulo $\\text{A}\\hat{\\text{O}}\\text{B}$ es de $1.2\\text{ radianes}$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong> la longitud del arco $\\text{ACB}$.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Halle</strong> el perímetro de la región sombreada.</div>
      <div class="inciso-puntos">[3]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $l = 10(1.2) = 12\\text{ cm}$</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Arco mayor $= 2\\pi(10) - 12$; perímetro $= 20\\pi - 12 + 20 = 20\\pi + 8\\text{ cm}$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1) A1 N2 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
