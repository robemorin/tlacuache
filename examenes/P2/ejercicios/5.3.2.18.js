import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Optimización de área superficial de cápsula con derivadas",
    tipo: 1,
    puntos: 14,
    traza: "2023NOVAASL02-TZ1-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner" style="margin-top:0;">SECCIÓN B</div>
    <p class="aviso-hoja-aparte"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en el cuadernillo de respuestas previsto a tal efecto. Comience cada pregunta en una página nueva.</p>

    <div class="max-mark">[Puntuación máxima: 14]</div>
    </div>

    <p>El sólido que se muestra en el siguiente diagrama está compuesto por un cilindro y dos semiesferas. El cilindro tiene una altura de $h\\text{ cm}$ y un radio de $x\\text{ cm}$. Las semiesferas encajan exactamente en ambos extremos del cilindro.</p>

    <div class="diagrama-centro">
      <svg width="280" height="145" viewBox="0 0 280 145" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
        <!-- Cápsula: rectángulo de x=80 a x=180, y=20 a y=110 (radio=45) -->
        <!-- Semiesfera izquierda -->
        <path d="M 80,20 A 45,45 0 0,0 80,110 Z" fill="#888" stroke="none"/>
        <!-- Semiesfera derecha -->
        <path d="M 180,20 A 45,45 0 0,1 180,110 Z" fill="#888" stroke="none"/>
        <!-- Cilindro central -->
        <rect x="80" y="20" width="100" height="90" fill="#c0c0c0" stroke="none"/>
        <!-- Elipses de unión -->
        <ellipse cx="80" cy="65" rx="10" ry="45" fill="#c0c0c0" stroke="none"/>
        <ellipse cx="180" cy="65" rx="10" ry="45" fill="#888" stroke="none"/>
        <!-- Contorno elipse izquierda: arco izquierdo sólido, derecho discontinuo -->
        <path d="M 80,20 A 10,45 0 0,0 80,110" fill="none" stroke="#111" stroke-width="1.2"/>
        <path d="M 80,20 A 10,45 0 0,1 80,110" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
        <!-- Contorno elipse derecha: arco izquierdo sólido, derecho discontinuo -->
        <path d="M 180,20 A 10,45 0 0,0 180,110" fill="none" stroke="#111" stroke-width="1.2"/>
        <path d="M 180,20 A 10,45 0 0,1 180,110" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>

        <!-- Cota h -->
        <line x1="80" y1="122" x2="180" y2="122" stroke="#111" stroke-width="1"/>
        <polygon points="80,122 86,119 86,125" fill="#111"/>
        <polygon points="180,122 174,119 174,125" fill="#111"/>
        <text x="126" y="138" font-style="italic">h</text>

        <!-- Cota x (radio) -->
        <line x1="238" y1="65" x2="238" y2="110" stroke="#111" stroke-width="1"/>
        <polygon points="238,65 235,71 241,71" fill="#111"/>
        <polygon points="238,110 235,104 241,104" fill="#111"/>
        <text x="246" y="92" font-style="italic">x</text>
      </svg>
    </div>

    <p>El volumen del cilindro es $41\\text{ cm}^3$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; <strong>Muestre que</strong> el área total de la superficie, $S\\text{ cm}^2$, del sólido viene dada por $S = \\dfrac{82}{x} + 4\\pi x^2$.</div>
      <div class="inciso-puntaje">[3]</div>
    </div>

    <p>El área total de la superficie del sólido tiene un máximo local o un mínimo local cuando $x = a$.</p>

    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; (i) &nbsp; <strong>Halle</strong> una expresión para $\\dfrac{\\mathrm{d}S}{\\mathrm{d}x}$.</div>
      <div class="inciso-puntaje"></div>
    </div>
    <div class="inciso subinciso">
      <div class="inciso-texto">(ii) &nbsp; <strong>A partir de lo anterior, halle</strong> el valor <strong>exacto</strong> de $a$.</div>
      <div class="inciso-puntaje">[5]</div>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(c) &nbsp; (i) &nbsp; <strong>Halle</strong> una expresión para $\\dfrac{\\mathrm{d}^2 S}{\\mathrm{d}x^2}$.</div>
      <div class="inciso-puntaje"></div>
    </div>
    <div class="inciso subinciso">
      <div class="inciso-texto">(ii) &nbsp; Utilice la segunda derivada de $S$ para <strong>justificar</strong> que $S$ es un mínimo cuando $x = a$.</div>
      <div class="inciso-puntaje"></div>
    </div>
    <div class="inciso subinciso">
      <div class="inciso-texto">(iii) &nbsp; <strong>Halle</strong> el área mínima de la superficie del sólido.</div>
      <div class="inciso-puntaje">[6]</div>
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
