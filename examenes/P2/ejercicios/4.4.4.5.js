import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de Venn y probabilidad condicionada en excursiones",
    tipo: 1,
    puntos: 12,
    traza: "2016NOVStudiesSL02-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un grupo de $66$ personas se van de vacaciones a Hawaii. Durante su estancia se organizaron tres viajes: un viaje en barco ($B$), un viaje en autocar ($C$) y un viaje en helicóptero ($H$).</p>
      <p>De este grupo de personas:</p>
      <ul class="lista-datos">
        <li>$3$ fueron a los tres viajes;</li>
        <li>$16$ fueron <strong>únicamente</strong> al viaje en autocar;</li>
        <li>$13$ fueron <strong>únicamente</strong> al viaje en barco;</li>
        <li>$5$ fueron <strong>únicamente</strong> al viaje en helicóptero;</li>
        <li>$x$ fueron al viaje en autocar y al viaje en helicóptero <strong>pero no</strong> al viaje en barco;</li>
        <li>$2x$ fueron al viaje en barco y al viaje en helicóptero <strong>pero no</strong> al viaje en autocar;</li>
        <li>$4x$ fueron al viaje en barco y al viaje en autocar <strong>pero no</strong> al viaje en helicóptero;</li>
        <li>$8$ no fueron a ninguno de los viajes.</li>
      </ul>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Dibuje con precisión</strong> un diagrama de Venn para representar toda esta información. Para ello, utilice conjuntos rotulados como $B$, $C$ y $H$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Muestre que</strong> $x = 3$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> el valor de $n(B \\cap C)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>Se escoge al azar a una persona de este grupo.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> la probabilidad de que esta persona</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) haya ido como mucho a un viaje;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) haya ido al viaje en autocar, sabiendo que esta persona también fue al viaje en barco y al viaje en helicóptero.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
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
