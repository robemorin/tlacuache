import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Pirámide 3D, volumen y optimización de ortoedro",
    tipo: 1,
    puntos: 13,
    traza: "2022MAYAASL02-TZ1-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">SECCIÓN B</div>
    <p class="seccion-instruccion"><strong>${i}.</strong> 
      Conteste <strong>todas</strong> las preguntas en el cuadernillo de respuestas provisto. Empiece una página nueva para cada respuesta. <strong>No</strong> escriba soluciones en esta página.
    </p>

    <div class="puntuacion-max">[Puntuación máxima: 13]</div>
    </div>

    <p><strong>Todas las longitudes en esta pregunta están expresadas en centímetros.</strong></p>

    <p>
      Un adorno metálico macizo tiene forma de pirámide recta, con vértice $\\text{V}$ y base cuadrada $\\text{ABCD}$. El centro de la base es $\\text{X}$. El punto $\\text{V}$ tiene coordenadas $(1, 5, 0)$ y el punto $\\text{A}$ tiene coordenadas $(-1, 1, 6)$.
    </p>

    <div class="figura-nota">la figura no está dibujada a escala</div>
    <div class="figura-box">
      <svg width="280" height="225" viewBox="0 0 280 225" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="13">
        <!-- Base cuadrada en perspectiva: A(45,180), B(165,200), C(235,160), D(115,140), Centro X(140,170), Vértice V(140,25) -->
        <!-- Aristas ocultas -->
        <line x1="45" y1="180" x2="115" y2="140" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
        <line x1="115" y1="140" x2="235" y2="160" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
        <line x1="140" y1="25" x2="115" y2="140" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
        <line x1="140" y1="25" x2="140" y2="170" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
        <!-- Aristas visibles -->
        <line x1="45" y1="180" x2="165" y2="200" stroke="#111" stroke-width="1.5"/>
        <line x1="165" y1="200" x2="235" y2="160" stroke="#111" stroke-width="1.5"/>
        <line x1="140" y1="25" x2="45" y2="180" stroke="#111" stroke-width="1.5"/>
        <line x1="140" y1="25" x2="165" y2="200" stroke="#111" stroke-width="1.5"/>
        <line x1="140" y1="25" x2="235" y2="160" stroke="#111" stroke-width="1.5"/>
        <!-- Etiquetas -->
        <text x="135" y="18">V</text>
        <text x="33" y="192">A</text>
        <text x="166" y="216">B</text>
        <text x="242" y="164">C</text>
        <text x="100" y="138">D</text>
        <text x="125" y="176">X</text>
      </svg>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span><strong>Halle</strong> $\\text{AV}$.</div>
      <div class="puntos">[2]</div>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span>Sabiendo que $\\text{A}\\widehat{\\text{V}}\\text{B} = 40^\\circ$, <strong>halle</strong> $\\text{AB}$.</div>
      <div class="puntos">[3]</div>
    </div>

    <p>El volumen de la pirámide es $57.2\\,\\text{cm}^3$, aproximado con tres cifras significativas.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span><strong>Halle</strong> la altura de la pirámide, $\\text{VX}$.</div>
      <div class="puntos">[3]</div>
    </div>

    <p>
      Un segundo adorno tiene forma de ortoedro con una base rectangular de longitud $2x\\,\\text{cm}$, anchura $x\\,\\text{cm}$ y altura $y\\,\\text{cm}$. El ortoedro tiene el mismo volumen que la pirámide.
    </p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(d)</span>El ortoedro tiene un área superficial mínima de $S\\,\\text{cm}^2$. <strong>Halle</strong> el valor de $S$.</div>
      <div class="puntos">[5]</div>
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
