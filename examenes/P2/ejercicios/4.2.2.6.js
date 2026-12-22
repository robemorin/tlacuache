import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.2. Histogramas y diagramas de caja y bigotes",
    titulo: "Diagramas de caja, valores atípicos y tiempos de reacción",
    tipo: 1,
    puntos: 6,
    traza: "2022MAYAASL02-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 6]</span>
      </div>

      <p><strong>${i}.</strong> Se seleccionó una muestra aleatoria compuesta por nueve adultos para comprobar si dormir bien afectaba al tiempo de reacción ante un estímulo visual. El tiempo de reacción de cada adulto se midió dos veces.</p>
      <p>La primera medición del tiempo de reacción se hizo una mañana después de que el adulto hubiera dormido bien. La segunda medición se hizo una mañana después de que ese mismo adulto no hubiera dormido bien.</p>
      <p>A continuación se muestran los diagramas de caja y bigotes correspondientes a esos tiempos de reacción (medidos en segundos).</p>

      <div class="figura-box">
        <svg width="480" height="225" viewBox="0 0 480 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dos diagramas de caja y bigotes comparando tiempos de reacción tras dormir bien y no dormir bien">
          <!-- Cuadrícula vertical: x = 60 corresponde a 0.24; escala: 0.02s = 25px -> 0.48s = 360 -->
          <!-- Líneas verticales cada 0.02s desde 0.22 (35) hasta 0.50 (385) -->
          <g stroke="#cbd5e1" stroke-width="0.9" stroke-dasharray="3,3">
            <line x1="35" y1="15" x2="35" y2="145"/>
            <line x1="60" y1="15" x2="60" y2="145"/>
            <line x1="85" y1="15" x2="85" y2="145"/>
            <line x1="110" y1="15" x2="110" y2="145"/>
            <line x1="135" y1="15" x2="135" y2="145"/>
            <line x1="160" y1="15" x2="160" y2="145"/>
            <line x1="185" y1="15" x2="185" y2="145"/>
            <line x1="210" y1="15" x2="210" y2="145"/>
            <line x1="235" y1="15" x2="235" y2="145"/>
            <line x1="260" y1="15" x2="260" y2="145"/>
            <line x1="285" y1="15" x2="285" y2="145"/>
            <line x1="310" y1="15" x2="310" y2="145"/>
            <line x1="335" y1="15" x2="335" y2="145"/>
            <line x1="360" y1="15" x2="360" y2="145"/>
            <line x1="385" y1="15" x2="385" y2="145"/>
          </g>
          <!-- Líneas verticales principales en 0.24, 0.30, 0.36, 0.42, 0.48 -->
          <g stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,3">
            <line x1="60" y1="15" x2="60" y2="145"/>
            <line x1="135" y1="15" x2="135" y2="145"/>
            <line x1="210" y1="15" x2="210" y2="145"/>
            <line x1="285" y1="15" x2="285" y2="145"/>
            <line x1="360" y1="15" x2="360" y2="145"/>
          </g>

          <!-- Caja superior (no durmió bien, gris): min=0.27(97.5), Q1=0.29(122.5), Med=0.35(197.5), Q3=0.39(247.5), max=0.48(360) -->
          <line x1="97.5" y1="55" x2="122.5" y2="55" stroke="#111" stroke-width="1.4"/>
          <line x1="97.5" y1="49" x2="97.5" y2="61" stroke="#111" stroke-width="1.4"/>
          <rect x="122.5" y="38" width="125" height="34" fill="#cbd5e1" stroke="#111" stroke-width="1.4"/>
          <line x1="197.5" y1="38" x2="197.5" y2="72" stroke="#111" stroke-width="1.8"/>
          <line x1="247.5" y1="55" x2="360" y2="55" stroke="#111" stroke-width="1.4"/>
          <line x1="360" y1="49" x2="360" y2="61" stroke="#111" stroke-width="1.4"/>

          <!-- Caja inferior (durmió bien, blanca): min=0.24(60), Q1=0.27(97.5), Med=0.28(110), Q3=0.35(197.5), max=0.46(335) -->
          <line x1="60" y1="108" x2="97.5" y2="108" stroke="#111" stroke-width="1.4"/>
          <line x1="60" y1="102" x2="60" y2="114" stroke="#111" stroke-width="1.4"/>
          <rect x="97.5" y="91" width="100" height="34" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <line x1="110" y1="91" x2="110" y2="125" stroke="#111" stroke-width="1.8"/>
          <line x1="197.5" y1="108" x2="335" y2="108" stroke="#111" stroke-width="1.4"/>
          <line x1="335" y1="102" x2="335" y2="114" stroke="#111" stroke-width="1.4"/>

          <!-- Eje horizontal -->
          <line x1="25" y1="145" x2="400" y2="145" stroke="#111" stroke-width="1.4"/>
          <!-- Ticks y etiquetas -->
          <g stroke="#111" stroke-width="1.2">
            <line x1="60" y1="145" x2="60" y2="152"/>
            <line x1="135" y1="145" x2="135" y2="152"/>
            <line x1="210" y1="145" x2="210" y2="152"/>
            <line x1="285" y1="145" x2="285" y2="152"/>
            <line x1="360" y1="145" x2="360" y2="152"/>
          </g>
          <g font-family="Georgia, serif" font-size="12" text-anchor="middle" fill="#111">
            <text x="60" y="167">0.24</text>
            <text x="135" y="167">0.30</text>
            <text x="210" y="167">0.36</text>
            <text x="285" y="167">0.42</text>
            <text x="360" y="167">0.48</text>
            <text x="415" y="149" text-anchor="start">(s)</text>
          </g>

          <!-- Leyenda -->
          <text x="190" y="186" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#111">Leyenda:</text>
          <rect x="190" y="193" width="14" height="10" fill="#fff" stroke="#111" stroke-width="1.1"/>
          <text x="210" y="202" font-family="Georgia, serif" font-size="11" fill="#111">Primer tiempo de reacción (durmió bien)</text>
          <rect x="190" y="209" width="14" height="10" fill="#cbd5e1" stroke="#111" stroke-width="1.1"/>
          <text x="210" y="218" font-family="Georgia, serif" font-size="11" fill="#111">Segundo tiempo de reacción (no durmió bien)</text>
        </svg>
      </div>

      <p>Considere el diagrama de caja y bigotes que representa los tiempos de reacción después de haber dormido bien.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> <strong>Indique</strong> la mediana de los tiempos de reacción después de haber dormido bien.</div>
        <span class="puntos">[1]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> <strong>Verifique</strong> que una medición de $0.46$ segundos no es un valor atípico.</div>
        <span class="puntos">[3]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span> <strong>Indique</strong> por qué parece que la media de los tiempos de reacción es mayor que la mediana de los tiempos de reacción.</div>
        <span class="puntos">[1]</span>
      </div>

      <p>Considere ahora los dos diagramas de caja y bigotes.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(d)</span> <strong>Comente</strong> si estos diagramas de caja y bigotes proporcionan alguna prueba que sugiera que no dormir bien hace que aumente el tiempo de reacción.</div>
        <span class="puntos">[1]</span>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="continuacion-label">(Continuación pregunta 5)</div>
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
