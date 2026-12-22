import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.2. Distribución Binomial",
    titulo: "Diagrama de árbol y distribución binomial con dados",
    tipo: 1,
    puntos: 12,
    traza: "2007MAYMSL02-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Se lanza un par de dados equilibrados.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Copie y complete</strong> el siguiente diagrama de árbol, que muestra los resultados posibles.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="360" height="250" viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg">
          <text x="65" y="42" font-family="Georgia, serif" font-size="13">Primer dado</text>
          <text x="65" y="58" font-family="Georgia, serif" font-size="13">del par</text>
          <text x="195" y="20" font-family="Georgia, serif" font-size="13">Segundo dado</text>
          <text x="195" y="36" font-family="Georgia, serif" font-size="13">del par</text>

          <!-- Primer nivel -->
          <line x1="40" y1="145" x2="145" y2="95" stroke="#111" stroke-width="1.4"/>
          <line x1="40" y1="145" x2="145" y2="195" stroke="#111" stroke-width="1.4"/>
          <!-- Guiones de probabilidad nivel 1 -->
          <line x1="78" y1="112" x2="100" y2="112" stroke="#111" stroke-width="1.2"/>
          <line x1="78" y1="184" x2="100" y2="184" stroke="#111" stroke-width="1.2"/>

          <text x="152" y="99" font-family="Georgia, serif" font-size="13">cuatro</text>
          <text x="152" y="191" font-family="Georgia, serif" font-size="13">no</text>
          <text x="152" y="206" font-family="Georgia, serif" font-size="13">cuatro</text>

          <!-- Segundo nivel (desde cuatro) -->
          <line x1="196" y1="95" x2="290" y2="55" stroke="#111" stroke-width="1.4"/>
          <line x1="196" y1="95" x2="290" y2="130" stroke="#111" stroke-width="1.4"/>
          <line x1="228" y1="68" x2="250" y2="68" stroke="#111" stroke-width="1.2"/>
          <line x1="228" y1="122" x2="250" y2="122" stroke="#111" stroke-width="1.2"/>

          <!-- Segundo nivel (desde no cuatro) -->
          <line x1="196" y1="195" x2="290" y2="155" stroke="#111" stroke-width="1.4"/>
          <line x1="196" y1="195" x2="290" y2="232" stroke="#111" stroke-width="1.4"/>
          <line x1="228" y1="168" x2="250" y2="168" stroke="#111" stroke-width="1.2"/>
          <line x1="228" y1="224" x2="250" y2="224" stroke="#111" stroke-width="1.2"/>

          <!-- Etiquetas finales -->
          <text x="297" y="59" font-family="Georgia, serif" font-size="13">cuatro</text>
          <text x="297" y="128" font-family="Georgia, serif" font-size="13">no</text>
          <text x="297" y="142" font-family="Georgia, serif" font-size="13">cuatro</text>
          <text x="297" y="159" font-family="Georgia, serif" font-size="13">cuatro</text>
          <text x="297" y="230" font-family="Georgia, serif" font-size="13">no</text>
          <text x="297" y="244" font-family="Georgia, serif" font-size="13">cuatro</text>
        </svg>
      </div>

      <p>Sea $E$ el suceso de que ocurra <strong>exactamente</strong> un cuatro cuando se lanza el par de dados.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> $\\text{P}(E)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Ahora se lanza el par de dados cinco veces.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Calcule</strong> la probabilidad de que el suceso $E$ ocurra <strong>exactamente</strong> tres veces en los cinco lanzamientos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Calcule</strong> la probabilidad de que el suceso $E$ ocurra <strong>al menos</strong> tres veces en los cinco lanzamientos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
