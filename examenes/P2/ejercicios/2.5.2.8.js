import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.2. Amplitud y periodo",
    titulo: "Modelo sinusoidal de una rueda de la fortuna",
    tipo: 1,
    puntos: 5,
    traza: "2021MAYAASL02-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 5]</span>
    </div>

    <p><strong>${i}.</strong> 
      Una rueda de la fortuna de $110$ metros de diámetro gira a velocidad constante. El punto más bajo de la rueda se encuentra a $10$ metros sobre el suelo, tal y como se muestra en el siguiente diagrama. $\\text{P}$ es un punto sobre la rueda. La rueda comienza a girar con $\\text{P}$ en el punto más bajo y completa una vuelta en $20$ minutos.
    </p>

    <div class="nota-escala">el diagrama no está dibujado a escala</div>
    <div class="figura-box">
      <svg width="320" height="230" viewBox="0 0 320 230" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;">
        <!-- Suelo -->
        <line x1="40" y1="210" x2="280" y2="210" stroke="#111" stroke-width="1.5"/>
        <!-- Soportes -->
        <polygon points="65,210 82,210 163,98 157,98" fill="#aaa"/>
        <polygon points="255,210 238,210 157,98 163,98" fill="#aaa"/>
        <!-- Rueda -->
        <circle cx="160" cy="98" r="82" fill="none" stroke="#111" stroke-width="1.5"/>
        <!-- Centro -->
        <circle cx="160" cy="98" r="7" fill="#999"/>
        <!-- Diámetro 110 m -->
        <line x1="80" y1="114" x2="240" y2="82" stroke="#111" stroke-width="1.2"/>
        <text x="142" y="92" font-family="Georgia, serif" font-size="13">110 m</text>
        <!-- Punto P -->
        <circle cx="101" cy="155" r="3.5" fill="#111"/>
        <text x="85" y="160" font-family="Georgia, serif" font-size="14">P</text>
        <!-- Flecha de giro -->
        <path d="M 85 145 A 90 90 0 0 1 70 92" fill="none" stroke="#111" stroke-width="1.2"/>
        <polygon points="70,92 66,99 74,98" fill="#111"/>
        <!-- Altura 10 m -->
        <line x1="160" y1="180" x2="160" y2="210" stroke="#111" stroke-width="1.2"/>
        <polygon points="160,180 157,187 163,187" fill="#111"/>
        <polygon points="160,210 157,203 163,203" fill="#111"/>
        <text x="167" y="199" font-family="Georgia, serif" font-size="13">10 m</text>
      </svg>
    </div>

    <p>
      La altura, $h$ metros, de $\\text{P}$ sobre el suelo después de $t$ minutos viene dada por $h(t) = a\\cos(bt) + c$, donde $a, b, c \\in \\mathbb{R}$.
    </p>
    <p><strong>Halle</strong> los valores de $a$, $b$ y $c$.</p>

    <div class="respuesta-box">
      <tlacuache-renglon n="9" color="gray" alto="28"></tlacuache-renglon>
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
