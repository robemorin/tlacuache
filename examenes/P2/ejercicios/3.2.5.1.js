import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.5. Ángulos de elevación y depresión",
    titulo: "Ángulo de elevación y volumen de monumento cónico",
    tipo: 1,
    puntos: 5,
    traza: "2024MAYAASL02-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="max-mark">[Puntuación máxima: 5]</div>
    </div>

    <p><strong>${i}.</strong> Un monumento tiene forma de cono recto con una altura vertical de $20$ metros. Oliver se encuentra a $5$ metros de la base del monumento. El nivel de sus ojos está a $1.8$ metros por encima del suelo y el ángulo de elevación desde el nivel de los ojos de Oliver hasta el vértice del cono es de $58^\\circ$, tal como se muestra en el siguiente diagrama.</p>

    <div class="diagrama-centro">
      <div class="nota-escala">la figura no está dibujada a escala</div>
      <svg width="420" height="210" viewBox="0 0 420 210" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
        <!-- Base elíptica del cono: centro (180, 170), rx=85, ry=22 -->
        <ellipse cx="180" cy="170" rx="85" ry="22" fill="#888" stroke="#111" stroke-width="1.2"/>
        <!-- Lados del cono desde vértice (180, 22) -->
        <line x1="180" y1="22" x2="95" y2="170" stroke="#111" stroke-width="1.3"/>
        <line x1="180" y1="22" x2="265" y2="170" stroke="#111" stroke-width="1.3"/>
        <!-- Altura discontinua y ángulo recto -->
        <line x1="180" y1="22" x2="180" y2="170" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
        <polyline points="180,158 192,158 192,170" fill="none" stroke="#111" stroke-width="1"/>

        <!-- Cota altura 20 m -->
        <line x1="72" y1="22" x2="180" y2="22" stroke="#111" stroke-width="0.9"/>
        <line x1="72" y1="170" x2="95" y2="170" stroke="#111" stroke-width="0.9"/>
        <line x1="78" y1="22" x2="78" y2="170" stroke="#111" stroke-width="1"/>
        <polygon points="78,22 75,28 81,28" fill="#111"/>
        <polygon points="78,170 75,164 81,164" fill="#111"/>
        <text x="42" y="100">20 m</text>

        <!-- Oliver en x=315, suelo y=170, ojos y=150 -->
        <line x1="315" y1="150" x2="315" y2="170" stroke="#111" stroke-width="2"/>
        <circle cx="315" cy="147" r="3" fill="#111"/>
        <!-- Línea visual horizontal desde ojos hacia el eje -->
        <line x1="180" y1="150" x2="315" y2="150" stroke="#111" stroke-width="0.9" stroke-dasharray="4,3"/>
        <!-- Línea de elevación al vértice -->
        <line x1="315" y1="150" x2="180" y2="22" stroke="#111" stroke-width="1.1"/>
        <!-- Arco 58° -->
        <path d="M 290,150 A 25,25 0 0,1 297,133" fill="none" stroke="#111" stroke-width="1.1"/>
        <text x="268" y="143">58°</text>

        <!-- Cota 1.8 m -->
        <line x1="326" y1="150" x2="326" y2="170" stroke="#111" stroke-width="1"/>
        <polygon points="326,150 323,155 329,155" fill="#111"/>
        <polygon points="326,170 323,165 329,165" fill="#111"/>
        <text x="332" y="164">1.8 m</text>

        <!-- Línea suelo y cota 5 m -->
        <line x1="180" y1="170" x2="322" y2="170" stroke="#111" stroke-width="0.9"/>
        <line x1="265" y1="184" x2="315" y2="184" stroke="#111" stroke-width="1"/>
        <polygon points="265,184 271,181 271,187" fill="#111"/>
        <polygon points="315,184 309,181 309,187" fill="#111"/>
        <text x="280" y="199">5 m</text>
      </svg>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; <strong>Halle</strong> el radio de la base del cono.</div>
      <div class="inciso-puntaje">[3]</div>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; <strong>Halle</strong> el volumen del monumento.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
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
