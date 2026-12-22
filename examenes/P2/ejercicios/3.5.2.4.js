import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Longitud de arco y área de sector circular",
    tipo: 1,
    puntos: 6,
    traza: "2015NOVMSL02-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">SECCIÓN A</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en las casillas provistas.</p>

      <span class="traza-tag">2015NOVMSL02-TZ0-01</span>
      </div>

      <p>La siguiente figura muestra un círculo de centro $\\text{O}$ y radio $3\\text{ cm}$.</p>

      <div class="figura-centrada">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="240" height="210" viewBox="0 0 240 210" aria-label="Círculo de centro O y radio 3 cm">
          <!-- Sector sombreado (ángulo reflejo 2pi - 1.3 rad) -->
          <!-- Centro (115, 105), radio 82. A en 0 rad -> (197, 105). C en 1.3 rad (~74.48 deg) -> (115 + 82*cos(1.3), 105 - 82*sin(1.3)) = (136.9, 26.0) -->
          <path d="M 115 105 L 136.9 26.0 A 82 82 0 1 0 197 105 Z" fill="#bfbfbf" stroke="#111" stroke-width="1.4"/>
          <!-- Sector blanco (1.3 rad) -->
          <path d="M 115 105 L 197 105 A 82 82 0 0 0 136.9 26.0 Z" fill="#ffffff" stroke="#111" stroke-width="1.4"/>
          <!-- Arco del ángulo 1.3 -->
          <path d="M 139 105 A 24 24 0 0 0 121.4 81.9" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Punto B en el arco menor (~0.65 rad) -> (115 + 82*0.796, 105 - 82*0.605) = (180.3, 55.4) -->
          <circle cx="180.3" cy="55.4" r="2.2" fill="#111"/>
          <!-- Etiquetas -->
          <text x="103" y="114" font-family="Georgia, serif" font-size="13">O</text>
          <text x="202" y="109" font-family="Georgia, serif" font-size="13">A</text>
          <text x="186" y="55" font-family="Georgia, serif" font-size="13">B</text>
          <text x="136" y="19" font-family="Georgia, serif" font-size="13">C</text>
          <text x="122" y="99" font-family="Georgia, serif" font-size="12">1.3</text>
          <text x="155" y="119" font-family="Georgia, serif" font-size="12">3</text>
        </svg>
      </div>

      <p>Los puntos $\\text{A}$, $\\text{B}$ y $\\text{C}$ pertenecen a la circunferencia y $\\text{A}\\hat{\\text{O}}\\text{C} = 1.3\\text{ radianes}$.</p>

      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Halle</strong> la longitud del arco $\\text{ABC}$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> el área de la región sombreada.</div>
        <div class="inciso-puntos">[4]</div>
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
