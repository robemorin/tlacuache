import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de Venn y probabilidad en encuesta de transporte",
    tipo: 1,
    puntos: 14,
    traza: "2016MAYStudiesSL02-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Se entrevistó a $180$ personas y se les preguntó por el tipo de transporte que habían utilizado en el último año, dándoles a elegir entre avión ($A$), tren ($T$) y autobús ($B$). Los datos obtenidos se muestran a continuación.</p>
      <ul class="datos-lista">
        <li>$47$ habían viajado en avión</li>
        <li>$68$ habían viajado en tren</li>
        <li>$122$ habían viajado en autobús</li>
        <li>$25$ habían viajado en avión y en tren</li>
        <li>$32$ habían viajado en avión y en autobús</li>
        <li>$35$ habían viajado en tren y en autobús</li>
        <li>$20$ habían viajado en los tres tipos de transporte</li>
      </ul>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Dibuje con precisión</strong> un diagrama de Venn que represente toda esta información.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el número de personas que, en el último año, han viajado</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) únicamente en autobús;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) en avión y también en autobús, pero no en tren;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(iii) al menos en dos tipos de transporte distintos;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(iv) en ninguno de esos tres tipos de transporte.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>

      <p>Del grupo de personas entrevistadas se elige una persona al azar.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la probabilidad de que esa persona, en el último año, haya utilizado un único tipo de transporte.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) Sabiendo que esa persona ha utilizado un único tipo de transporte en el último año, <strong>halle</strong> la probabilidad de que dicha persona haya viajado en avión.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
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
