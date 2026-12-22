import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.1. Geometría de sólidos (3D)",
    seccion: "3.1.2. Volumen de cuerpos compuestos (prismas, pirámides, cilindros, conos, esferas)",
    titulo: "Centro y radio en 3D y volumen de un cono recto",
    tipo: 1,
    puntos: 7,
    traza: "2022NOVAASL01-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 7]</div>
    </div>

    <p><strong>${i}.</strong> Considere un círculo de diámetro $\\text{AB}$, donde $\\text{A}$ tiene por coordenadas $(1, 4, 0)$ y $\\text{B}$ tiene por coordenadas $(-3, 2, -4)$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span><strong>Halle</strong>:</div>
      <div class="puntos"></div>
    </div>
    <div class="subapartado">
      <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(i)</span>las coordenadas del centro del círculo;</div>
      <div class="puntos"></div>
    </div>
    <div class="subapartado">
      <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(ii)</span>el radio del círculo.</div>
      <div class="puntos">[4]</div>
    </div>

    <p>El círculo es la base de un cono recto cuyo vértice $\\text{V}$ tiene por coordenadas $(-1, -1, 0)$.</p>

    <div class="figura-nota">la figura no está dibujada a escala</div>
    <div class="figura-box">
      <svg width="220" height="175" viewBox="0 0 220 175" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="13">
        <!-- V=(110,25), A=(45,145), B=(175,145), centro=(110,145) -->
        <!-- Semielipse trasera punteada -->
        <path d="M 45,145 A 65,16 0 0 1 175,145" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
        <!-- Semielipse delantera continua -->
        <path d="M 45,145 A 65,16 0 0 0 175,145" fill="none" stroke="#111" stroke-width="1.3"/>
        <!-- Diámetro AB punteado -->
        <line x1="45" y1="145" x2="175" y2="145" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
        <!-- Altura punteada -->
        <line x1="110" y1="25" x2="110" y2="145" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
        <!-- Ángulo recto en el centro -->
        <polyline points="110,135 120,135 120,145" fill="none" stroke="#111" stroke-width="1"/>
        <!-- Generatrices VA y VB -->
        <line x1="110" y1="25" x2="45" y2="145" stroke="#111" stroke-width="1.4"/>
        <line x1="110" y1="25" x2="175" y2="145" stroke="#111" stroke-width="1.4"/>
        <!-- Etiquetas -->
        <text x="105" y="18">V</text>
        <text x="29" y="149">A</text>
        <text x="181" y="149">B</text>
      </svg>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span><strong>Halle</strong> el volumen exacto del cono.</div>
      <div class="puntos">[3]</div>
    </div>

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
