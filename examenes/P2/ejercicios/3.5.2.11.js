import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Tangentes a circunferencia y área de sector circular",
    tipo: 1,
    puntos: 7,
    traza: "2020NOVMSL02-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 7]</div>
      </div>

      <p><strong>${i}.</strong> El siguiente diagrama muestra un círculo de centro $\\text{O}$ y radio igual a $1\\text{ cm}$. Los puntos $\\text{A}$ y $\\text{B}$ pertenecen a la circunferencia del círculo y $\\text{A}\\hat{\\text{O}}\\text{B} = 2\\theta$, donde $0 < \\theta < \\dfrac{\\pi}{2}$.</p>
      <p>Las tangentes al círculo en $\\text{A}$ y en $\\text{B}$ se cortan en el punto $\\text{C}$.</p>

      <p class="no-escala">la figura no está dibujada a escala</p>
      <div class="diagrama-box">
        <svg width="310" height="175" viewBox="0 0 310 175" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
          <!-- O=(95,88), r=58, theta=66 deg => A=(95+58*cos66, 88-58*sin66)=(118.6, 35.0), B=(118.6, 141.0), C=(95+58/cos66, 88)=(237.6, 88) -->
          <!-- Región sombreada entre tangentes AC, BC y arco ADB -->
          <path d="M 118.6 35.0 L 237.6 88 L 118.6 141.0 A 58 58 0 0 0 118.6 35.0 Z" fill="#b8bcc2" stroke="none"/>
          <!-- Círculo -->
          <circle cx="95" cy="88" r="58" fill="none" stroke="#111" stroke-width="1.4"/>
          <!-- Radios OA y OB -->
          <line x1="95" y1="88" x2="118.6" y2="35.0" stroke="#111" stroke-width="1.2"/>
          <line x1="95" y1="88" x2="118.6" y2="141.0" stroke="#111" stroke-width="1.2"/>
          <!-- Tangentes extendidas -->
          <line x1="72" y1="14.3" x2="268" y2="101.5" stroke="#111" stroke-width="1.3"/>
          <line x1="72" y1="161.7" x2="268" y2="74.5" stroke="#111" stroke-width="1.3"/>
          <!-- Arco 2theta -->
          <path d="M 103.5 68.5 A 21 21 0 0 1 103.5 107.5" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Puntos O, D, C -->
          <circle cx="95" cy="88" r="2.3" fill="#111"/>
          <circle cx="153" cy="88" r="2.3" fill="#111"/>
          <circle cx="237.6" cy="88" r="2.3" fill="#111"/>
          <!-- Etiquetas -->
          <text x="80" y="92">O</text>
          <text x="119" y="28">A</text>
          <text x="119" y="158">B</text>
          <text x="158" y="92">D</text>
          <text x="234" y="106">C</text>
          <text x="98" y="61">1</text>
          <text x="98" y="92" font-size="11.5">2<tspan font-style="italic">&#952;</tspan></text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span><strong>Muestre que</strong> $\\text{AC} = \\tan\\theta$.</div>
        <div class="puntos">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span><strong>Halle</strong> el valor de $\\theta$ para el cual el área de la región sombreada es igual al área del sector circular $\\text{OADB}$.</div>
        <div class="puntos">[6]</div>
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
