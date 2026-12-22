import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Regla del coseno y ángulos de elevación en edificios",
    tipo: 1,
    puntos: 6,
    traza: "2023MAYAASL02-TZ2-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="max-mark">[Puntuación máxima: 6]</div>
    </div>

    <p><strong>${i}.</strong> La siguiente figura muestra dos edificios situados sobre un terreno llano.</p>
    <p>Desde un punto $\\text{P}$ situado en el suelo directamente entre los dos edificios, el ángulo de elevación hasta la parte superior de cada edificio es $\\theta$.</p>

    <div class="diagrama-centro">
      <div class="nota-escala">la figura no está dibujada a escala</div>
      <svg width="420" height="205" viewBox="0 0 420 205" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
        <!-- Suelo -->
        <line x1="20" y1="180" x2="400" y2="180" stroke="#111" stroke-width="1.5"/>
        <!-- Edificio izquierdo (más alto) -->
        <rect x="45" y="30" width="70" height="150" fill="#cbd5e1" stroke="#111" stroke-width="1.4"/>
        <!-- Edificio derecho (más bajo) -->
        <rect x="305" y="90" width="70" height="90" fill="#cbd5e1" stroke="#111" stroke-width="1.4"/>
        <!-- Ángulos rectos en las bases -->
        <rect x="115" y="170" width="10" height="10" fill="none" stroke="#111" stroke-width="1"/>
        <rect x="295" y="170" width="10" height="10" fill="none" stroke="#111" stroke-width="1"/>
        <!-- Líneas punteadas PA y PB -->
        <line x1="235" y1="180" x2="115" y2="30" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
        <line x1="235" y1="180" x2="305" y2="90" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
        <!-- Línea continua AB -->
        <line x1="115" y1="30" x2="305" y2="90" stroke="#111" stroke-width="1.4"/>
        <!-- Arcos para theta -->
        <path d="M 212 180 A 23 23 0 0 1 221 162" fill="#e2e8f0" stroke="#111" stroke-width="1"/>
        <path d="M 258 180 A 23 23 0 0 0 249 162" fill="#e2e8f0" stroke="#111" stroke-width="1"/>
        <!-- Etiquetas -->
        <text x="112" y="23" text-anchor="middle" font-weight="bold">A</text>
        <text x="308" y="83" text-anchor="middle" font-weight="bold">B</text>
        <text x="235" y="197" text-anchor="middle" font-weight="bold">P</text>
        <text x="124" y="112" font-style="italic">h</text>
        <text x="218" y="54" text-anchor="middle">154 m</text>
        <text x="195" y="102" text-anchor="middle">150 m</text>
        <text x="255" y="128" text-anchor="middle">90 m</text>
        <text x="202" y="173" font-style="italic">θ</text>
        <text x="261" y="173" font-style="italic">θ</text>
      </svg>
    </div>

    <p>La distancia desde el punto $\\text{P}$ hasta el punto $\\text{A}$, situado en la parte superior del edificio más alto, es $150$ metros.</p>
    <p>La distancia desde el punto $\\text{P}$ hasta el punto $\\text{B}$, situado en la parte superior del edificio más bajo, es $90$ metros.</p>
    <p>La distancia entre $\\text{A}$ y $\\text{B}$ es $154$ metros.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong> la medida de $\\text{A}\\widehat{\\text{P}}\\text{B}$.</div>
      <div class="inciso-puntaje">[3]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Halle</strong> la altura, $h$, del edificio más alto.</div>
      <div class="inciso-puntaje">[3]</div>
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
