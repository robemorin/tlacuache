import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Sectores circulares iguales y teorema del coseno",
    tipo: 1,
    puntos: 7,
    traza: "2016NOVMSL02-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> La siguiente figura muestra un círculo de centro $\\text{O}$ y radio $r\\text{ mm}$. El círculo está dividido en cinco sectores circulares iguales.</p>
      <div class="figura-nota">la figura no está dibujada a escala</div>
      <div class="figura-box">
        <svg width="260" height="230" viewBox="0 0 260 230" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
          <!-- Centro O = (130, 115), radio R = 90 -->
          <!-- Sector sombreado OAB: ángulos 140° y 212° (diferencia 72°) -->
          <!-- B: 212° -> x = 130 + 90*cos(212°) = 53.7, y = 115 + 90*sin(212°) = 67.3 -->
          <!-- A: 140° -> x = 130 + 90*cos(140°) = 61.1, y = 115 + 90*sin(140°) = 172.9 -->
          <path d="M 130 115 L 53.7 67.3 A 90 90 0 0 0 61.1 172.9 Z" fill="#cbd5e1" stroke="none"/>
          <!-- Cuerda AB -->
          <line x1="53.7" y1="67.3" x2="61.1" y2="172.9" stroke="#111" stroke-width="1.3"/>
          <!-- Círculo -->
          <circle cx="130" cy="115" r="90" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- 5 radios (cada 72°): 212°, 140°, 68°, 356°, 284° -->
          <line x1="130" y1="115" x2="53.7" y2="67.3" stroke="#111" stroke-width="1.3"/>
          <line x1="130" y1="115" x2="61.1" y2="172.9" stroke="#111" stroke-width="1.3"/>
          <line x1="130" y1="115" x2="163.7" y2="198.4" stroke="#111" stroke-width="1.3"/>
          <line x1="130" y1="115" x2="219.8" y2="108.7" stroke="#111" stroke-width="1.3"/>
          <line x1="130" y1="115" x2="151.8" y2="27.7" stroke="#111" stroke-width="1.3"/>
          <!-- Arco del ángulo theta -->
          <path d="M 104.6 99.1 A 30 30 0 0 0 107.0 134.3" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Etiquetas -->
          <text x="137" y="127">O</text>
          <text x="41" y="65">B</text>
          <text x="47" y="186">A</text>
          <text x="108" y="121" font-style="italic">θ</text>
          <text x="98" y="156" font-style="italic">r</text>
        </svg>
      </div>
      <p>Uno de los sectores circulares es $\\text{OAB}$, y $\\text{A}\\hat{\\text{O}}\\text{B} = \\theta$.</p>
      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Escriba</strong> el valor <strong>exacto</strong> de $\\theta$ en radianes.</div>
        <div class="inciso-puntos">[1]</div>
      </div>
      <p>El área del sector circular $\\text{AOB}$ es igual a $20\\pi\\text{ mm}^2$.</p>
      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> el valor de $r$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) <strong>Halle</strong> $\\text{AB}$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="9" color="gray" alto="26"></tlacuache-renglon>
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
