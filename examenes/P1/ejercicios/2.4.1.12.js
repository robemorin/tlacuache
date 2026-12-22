import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.4. Modelos exponenciales",
    seccion: "2.4.1. Funciones de crecimiento y decaimiento exponencial",
    titulo: "Modelo exponencial y asíntota (levadura en disolución)",
    tipo: 1,
    puntos: 6,
    traza: "2018NOVStudiesSL01-TZ0-15"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La cantidad de levadura, $g$ gramos, en una disolución de azúcar se puede modelizar por la función</p>
      $$g(t) = 10 - k(c^{-t}) \\quad \\text{para } t \\ge 0,$$
      <p>donde $t$ es el tiempo en minutos.</p>
      <p>A continuación se muestra el gráfico de $g(t)$.</p>

      <div class="diagrama-centro">
        <svg width="280" height="190" viewBox="0 0 280 190" xmlns="http://www.w3.org/2000/svg">
          <!-- Ejes -->
          <line x1="50" y1="165" x2="255" y2="165" stroke="#111" stroke-width="1.3"/>
          <polyline points="248,160 255,165 248,170" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="261" y="170" font-family="Georgia, serif" font-style="italic" font-size="14">t</text>

          <line x1="50" y1="165" x2="50" y2="18" stroke="#111" stroke-width="1.3"/>
          <polyline points="45,25 50,18 55,25" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="16" y="24" font-family="Georgia, serif" font-style="italic" font-size="14">g(t)</text>
          <text x="38" y="178" font-family="Georgia, serif" font-size="13">0</text>

          <!-- Asíntota horizontal -->
          <line x1="50" y1="85" x2="245" y2="85" stroke="#111" stroke-width="1.1" stroke-dasharray="6,5"/>

          <!-- Curva exponencial g(t) = 10 - 8 * 2^(-t) -->
          <path d="M 50,149 C 80,105 135,88 242,86" fill="none" stroke="#111" stroke-width="1.6"/>
        </svg>
      </div>

      <p>En esta disolución, la cantidad inicial de levadura es igual a $2$ gramos.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el valor de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>La cantidad de levadura que hay en esta disolución al cabo de $3$ minutos es igual a $9$ gramos.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $c$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> la cantidad máxima de levadura en esta disolución.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="respuesta-label">Operaciones y respuesta:</div>
        <tlacuache-renglon n="18" color="gray" alto="28"></tlacuache-renglon>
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
