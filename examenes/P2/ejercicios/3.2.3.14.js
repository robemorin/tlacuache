import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Teorema del coseno y ecuación cuadrática en señal de torre",
    tipo: 1,
    puntos: 6,
    traza: "2018NOVMSL02-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 6]</div>
      </div>
      <p><strong>${i}.</strong> 
        Una torre de comunicaciones, $\\text{T}$, emite una señal que llega hasta los teléfonos móviles que se encuentran en un radio de $32\\text{ km}$. Una carretera recta atraviesa la zona que cubre la señal de la torre.
      </p>
      <p>
        La siguiente figura muestra una recta que representa la carretera y un círculo que representa la zona que cubre la señal de la torre. El punto $\\text{R}$ pertenece a la circunferencia de este círculo y los puntos $\\text{S}$ y $\\text{R}$ están situados en la carretera. El punto $\\text{S}$ se encuentra a $38\\text{ km}$ de la torre y $\\text{R}\\widehat{\\text{S}}\\text{T} = 43^\\circ$.
      </p>
      <div class="nota-escala">la figura no está dibujada a escala</div>
      <div class="diagrama-box">
        <svg width="400" height="220" viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
          <!-- Círculo de cobertura -->
          <circle cx="220" cy="110" r="88" fill="#cbd5e1" stroke="#111" stroke-width="1.4" stroke-dasharray="5,4"/>
          <!-- Carretera -->
          <line x1="55" y1="172" x2="365" y2="172" stroke="#111" stroke-width="1.6"/>
          <!-- Segmento ST -->
          <line x1="75" y1="172" x2="220" y2="110" stroke="#111" stroke-width="1.4"/>
          <!-- Radio horizontal desde T -->
          <line x1="220" y1="110" x2="308" y2="110" stroke="#111" stroke-width="1.4"/>
          <!-- Arco de 43 grados -->
          <path d="M 118 172 A 43 43 0 0 0 114.5 155" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Puntos -->
          <circle cx="220" cy="110" r="2.5" fill="#111"/>
          <circle cx="75" cy="172" r="2.5" fill="#111"/>
          <circle cx="282.5" cy="172" r="2.5" fill="#111"/>
          <!-- Etiquetas -->
          <text x="218" y="102" font-family="Georgia, serif" font-size="14" font-weight="bold">T</text>
          <text x="70" y="192" font-family="Georgia, serif" font-size="14" font-weight="bold">S</text>
          <text x="282" y="192" font-family="Georgia, serif" font-size="14" font-weight="bold">R</text>
          <text x="255" y="104" font-family="Georgia, serif" font-size="13">32</text>
          <text x="135" y="136" font-family="Georgia, serif" font-size="13">38</text>
          <text x="122" y="166" font-family="Georgia, serif" font-size="12">43°</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span>Sea $\\text{SR} = x$. <strong>Utilice</strong> el teorema del coseno para <strong>mostrar que</strong> $x^2 - (76\\cos 43^\\circ)\\,x + 420 = 0$.</div>
        <div class="puntos">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span><strong>A partir de lo anterior, o de cualquier otro modo</strong>, <strong>halle</strong> la longitud total del tramo de carretera en el que la señal de la torre llega a los teléfonos móviles.</div>
        <div class="puntos">[4]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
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
