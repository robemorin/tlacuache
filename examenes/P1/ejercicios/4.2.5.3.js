import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.5. Valores atípicos",
    titulo: "Diagrama de caja y bigotes, cuartiles y valores atípicos",
    tipo: 1,
    puntos: 5,
    traza: "2021MAYAASL01-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 5]</span>
      </div>

      <p><strong>${i}.</strong> Un estudiante de investigación pesó huevos de lagartija en gramos y registró los resultados. El siguiente diagrama de caja y bigotes muestra un resumen de los resultados, donde $L$ y $U$ son el cuartil inferior y el cuartil superior respectivamente.</p>

      <div class="nota-escala">la figura no está dibujada a escala</div>
      <div class="figura-box">
        <svg width="380" height="90" viewBox="0 0 380 90" xmlns="http://www.w3.org/2000/svg">
          <!-- Bigote izquierdo -->
          <line x1="35" y1="15" x2="35" y2="55" stroke="#111" stroke-width="1.3"/>
          <line x1="35" y1="35" x2="65" y2="35" stroke="#111" stroke-width="1.3"/>
          <!-- Caja -->
          <rect x="65" y="15" width="160" height="40" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Mediana -->
          <line x1="185" y1="15" x2="185" y2="55" stroke="#111" stroke-width="1.3"/>
          <!-- Bigote derecho -->
          <line x1="225" y1="35" x2="345" y2="35" stroke="#111" stroke-width="1.3"/>
          <line x1="345" y1="15" x2="345" y2="55" stroke="#111" stroke-width="1.3"/>
          <!-- Etiquetas -->
          <text x="27" y="75" font-family="Georgia, serif" font-size="13">10</text>
          <text x="60" y="75" font-family="Georgia, serif" font-style="italic" font-size="13">L</text>
          <text x="177" y="75" font-family="Georgia, serif" font-size="13">40</text>
          <text x="220" y="75" font-family="Georgia, serif" font-style="italic" font-size="13">U</text>
          <text x="337" y="75" font-family="Georgia, serif" font-size="13">75</text>
        </svg>
      </div>

      <p>El rango intercuartil es de $20$ gramos y no hay valores atípicos en los resultados.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> <strong>Halle</strong> el menor valor posible de $U$.</div>
        <span class="puntos">[3]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> <strong>A partir de lo anterior</strong>, <strong>halle</strong> el menor valor posible de $L$.</div>
        <span class="puntos">[2]</span>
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
