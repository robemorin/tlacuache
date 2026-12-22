import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de árbol, probabilidad condicional y diagrama de Venn",
    tipo: 1,
    puntos: 16,
    traza: "2018MAYStudiesSL02-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En una empresa se sabe que el $25\\%$ de los empleados se encuentran con algún atasco de camino al trabajo. De entre aquellos que se encuentran con algún atasco, la probabilidad de que lleguen tarde al trabajo es del $80\\%$.</p>
      <p>De entre aquellos que no se encuentran ningún atasco, la probabilidad de que lleguen tarde al trabajo es del $15\\%$.</p>
      <p>El siguiente diagrama de árbol ilustra toda esta información.</p>

      <div class="diagrama-centro">
        <svg width="460" height="230" viewBox="0 0 460 230" xmlns="http://www.w3.org/2000/svg" font-family="Arial, Helvetica, sans-serif" font-size="13">
          <!-- Primer nivel -->
          <line x1="25" y1="115" x2="125" y2="60" stroke="#111" stroke-width="1.3"/>
          <line x1="25" y1="115" x2="125" y2="170" stroke="#111" stroke-width="1.3"/>
          <text x="60" y="78" fill="#111">0.25</text>
          <text x="60" y="160" fill="#111">0.75</text>

          <!-- Nodos nivel 1 -->
          <text x="132" y="55" fill="#111">hay</text>
          <text x="132" y="71" fill="#111">atasco</text>
          <text x="132" y="165" fill="#111">no hay</text>
          <text x="132" y="181" fill="#111">atasco</text>

          <!-- Segundo nivel superior -->
          <line x1="185" y1="60" x2="285" y2="25" stroke="#111" stroke-width="1.3"/>
          <line x1="185" y1="60" x2="285" y2="95" stroke="#111" stroke-width="1.3"/>
          <text x="218" y="34" fill="#111">0.80</text>
          <text x="232" y="92" fill="#111" font-style="italic">a</text>

          <!-- Segundo nivel inferior -->
          <line x1="185" y1="170" x2="285" y2="135" stroke="#111" stroke-width="1.3"/>
          <line x1="185" y1="170" x2="285" y2="205" stroke="#111" stroke-width="1.3"/>
          <text x="218" y="144" fill="#111">0.15</text>
          <text x="232" y="202" fill="#111" font-style="italic">b</text>

          <!-- Etiquetas finales -->
          <text x="293" y="22" fill="#111">llega tarde</text>
          <text x="293" y="38" fill="#111">al trabajo</text>

          <text x="293" y="83" fill="#111">no llega</text>
          <text x="293" y="99" fill="#111">tarde al</text>
          <text x="293" y="115" fill="#111">trabajo</text>

          <text x="293" y="132" fill="#111">llega tarde</text>
          <text x="293" y="148" fill="#111">al trabajo</text>

          <text x="293" y="193" fill="#111">no llega</text>
          <text x="293" y="209" fill="#111">tarde al</text>
          <text x="293" y="225" fill="#111">trabajo</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Escriba</strong> el valor de
          <div class="subapartado">(i) $a$;</div>
          <div class="subapartado">(ii) $b$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) <strong>Utilice</strong> el diagrama de árbol para <strong>hallar</strong> la probabilidad de que un empleado
          <div class="subapartado">(i) se haya encontrado con un atasco y haya llegado tarde a trabajar;</div>
          <div class="subapartado">(ii) haya llegado tarde a trabajar;</div>
          <div class="subapartado">(iii) se haya encontrado con un atasco, sabiendo que llegó tarde a trabajar.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[8]</div>
      </div>

      <p>La empresa decide analizar los diferentes medios de transporte que han utilizado sus trabajadores en el último año para ir a trabajar. Vieron que los tres medios de transporte que más se utilizaron para ir a trabajar fueron el transporte público ($P$), el coche ($C$) y la bicicleta ($B$).</p>
      <p>La empresa sabe que, en el último año, hubo $20$ trabajadores que fueron en coche a trabajar, $28$ que fueron en bicicleta y $19$ que utilizaron el transporte público.</p>
      <p>Algunos de estos datos se muestran en el siguiente diagrama de Venn.</p>

      <div class="diagrama-centro">
        <svg width="290" height="200" viewBox="0 0 290 200" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="14">
          <text x="8" y="22" font-style="italic">U</text>
          <rect x="28" y="10" width="248" height="180" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Círculo P (arriba izquierda) -->
          <circle cx="122" cy="76" r="52" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Círculo C (arriba derecha) -->
          <circle cx="182" cy="76" r="52" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Círculo B (abajo centro) -->
          <circle cx="152" cy="126" r="52" fill="none" stroke="#111" stroke-width="1.3"/>

          <!-- Etiquetas de conjuntos -->
          <text x="64" y="36" font-style="italic">P</text>
          <text x="228" y="36" font-style="italic">C</text>
          <text x="206" y="172" font-style="italic">B</text>

          <!-- Valores en regiones -->
          <text x="100" y="68" font-style="italic">y</text>
          <text x="148" y="64">2</text>
          <text x="196" y="68">6</text>
          <text x="148" y="96">4</text>
          <text x="118" y="114" font-style="italic">x</text>
          <text x="174" y="114">8</text>
          <text x="144" y="154">13</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) <strong>Halle</strong> el valor de
          <div class="subapartado">(i) $x$;</div>
          <div class="subapartado">(ii) $y$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>En la empresa hay $54$ trabajadores.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> cuántos trabajadores, en el último año, no fueron a trabajar ni en coche, ni en bicicleta ni en transporte público.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Halle</strong> $n((C \\cup B) \\cap P')$.</div>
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
