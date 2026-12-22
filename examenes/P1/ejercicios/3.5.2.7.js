import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Área y perímetro de sectores circulares",
    tipo: 1,
    puntos: 6,
    traza: "2018NOVMSL01-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 6]</div>
      </div>
      <p><strong>${i}.</strong> La siguiente figura muestra un círculo de centro $\\text{A}$ y radio $6\\text{ cm}$.</p>

      <div class="no-escala">la figura no está dibujada a escala</div>
      <div class="figura-box">
        <svg width="240" height="210" viewBox="0 0 240 210" xmlns="http://www.w3.org/2000/svg">
          <!-- Centro A(120,105), radio 80 -->
          <!-- B a -57.3° (arriba derecha): x=120+80*cos(57.3)=163.2, y=105-80*sin(57.3)=37.7 -->
          <!-- C a +57.3° (abajo derecha): x=163.2, y=172.3 -->
          <!-- Sector sombreado B-A-C (ángulo 2 rad ≈ 114.6°) -->
          <path d="M 120 105 L 163.2 37.7 A 80 80 0 0 1 163.2 172.3 Z" fill="#b0b0b0" stroke="none"/>
          <circle cx="120" cy="105" r="80" fill="none" stroke="#111" stroke-width="1.5"/>
          <line x1="120" y1="105" x2="163.2" y2="37.7" stroke="#111" stroke-width="1.4"/>
          <line x1="120" y1="105" x2="163.2" y2="172.3" stroke="#111" stroke-width="1.4"/>
          <!-- Arco ángulo 2 -->
          <path d="M 131.9 86.5 A 22 22 0 0 1 131.9 123.5" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Punto D en el arco mayor (arriba izquierda) -->
          <circle cx="52" cy="63" r="2.2" fill="#111"/>
          <!-- Etiquetas -->
          <text x="108" y="110" font-family="Georgia, serif" font-size="14">A</text>
          <text x="167" y="34" font-family="Georgia, serif" font-size="14">B</text>
          <text x="167" y="186" font-family="Georgia, serif" font-size="14">C</text>
          <text x="38" y="62" font-family="Georgia, serif" font-size="14">D</text>
          <text x="131" y="72" font-family="Georgia, serif" font-size="13">6</text>
          <text x="135" y="110" font-family="Georgia, serif" font-size="13">2</text>
        </svg>
      </div>

      <p>Los puntos $\\text{B}$, $\\text{C}$ y $\\text{D}$ pertenecen a la circunferencia y $\\text{B}\\widehat{\\text{A}}\\text{C} = 2$ radianes.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el área del sector circular sombreado.</div>
        <div class="apartado-pts">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el perímetro del sector circular que no está sombreado, $\\text{ABDC}$.</div>
        <div class="apartado-pts">[4]</div>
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
