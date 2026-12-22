import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Ángulo en triángulo rectángulo y área con sector circular",
    tipo: 1,
    puntos: 7,
    traza: "2019NOVMSL02-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 7]</div>
      </div>

      <p><strong>${i}.</strong> En la siguiente figura se muestra un triángulo rectángulo $\\text{ABC}$, siendo $\\text{AC} = 10\\text{ cm}$, $\\text{AB} = 6\\text{ cm}$ y $\\text{BC} = 8\\text{ cm}$.</p>
      <p style="margin-left: 36px;">
        Los puntos $\\text{D}$ y $\\text{F}$ pertenecen a $[\\text{AC}]$.<br>
        $[\\text{BD}]$ es perpendicular a $[\\text{AC}]$.<br>
        $\\text{BEF}$ es el arco de una circunferencia con centro en $\\text{A}$.<br>
        La región $R$ está delimitada por $[\\text{BD}]$, $[\\text{DF}]$ y el arco $\\text{BEF}$.
      </p>

      <p class="no-escala">la figura no está dibujada a escala</p>
      <div class="diagrama-box">
        <svg width="360" height="205" viewBox="0 0 360 205" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
          <!-- Coordenadas exactas escaladas por 26: A=(50,160), C=(310,160), D=(143.6,160), B=(143.6,35.2), F=(206,160), r=156 -->
          <!-- Región sombreada R: D -> B -> arco BEF -> F -> D -->
          <path d="M 143.6 160 L 143.6 35.2 A 156 156 0 0 1 206 160 Z" fill="#b0b5bc" stroke="none"/>
          <!-- Triángulo ABC -->
          <polygon points="50,160 143.6,35.2 310,160" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Altura BD discontinua -->
          <line x1="143.6" y1="35.2" x2="143.6" y2="160" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
          <!-- Arco BEF -->
          <path d="M 143.6 35.2 A 156 156 0 0 1 206 160" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Ángulo recto en B -->
          <polyline points="135.8,45.6 146.2,53.4 154,43" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Ángulo recto en D -->
          <polyline points="131.6,160 131.6,148 143.6,148" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Punto E sobre el arco (ángulo ~27 deg desde AC: x=50+156*cos(27)=189, y=160-156*sin(27)=89.2) -->
          <circle cx="189" cy="89.2" r="2.3" fill="#111"/>
          <!-- Flecha de cota AC = 10 -->
          <line x1="50" y1="184" x2="310" y2="184" stroke="#111" stroke-width="1.1"/>
          <polygon points="50,184 58,180.5 58,187.5" fill="#111"/>
          <polygon points="310,184 302,180.5 302,187.5" fill="#111"/>
          <!-- Etiquetas -->
          <text x="34" y="164">A</text>
          <text x="139" y="25">B</text>
          <text x="315" y="164">C</text>
          <text x="139" y="176">D</text>
          <text x="202" y="176">F</text>
          <text x="195" y="92">E</text>
          <text x="165" y="114" font-style="italic" font-size="14">R</text>
          <text x="82" y="94">6</text>
          <text x="234" y="92">8</text>
          <text x="172" y="200">10</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span><strong>Halle</strong> $\\text{B}\\hat{\\text{A}}\\text{C}$.</div>
        <div class="puntos">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span><strong>Halle</strong> el área de $R$.</div>
        <div class="puntos">[5]</div>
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
