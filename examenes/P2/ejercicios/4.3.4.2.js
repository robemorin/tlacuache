import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Diagrama de dispersión, correlación y regresión lineal PM10",
    tipo: 1,
    puntos: 12,
    traza: "2016MAYStudiesSL02-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Para un estudio ecológico, Ernesto midió la concentración promedio ($y$) del polvo fino, PM10, en el aire a diferentes distancias ($x$) de una central eléctrica. Sus datos se representan en el siguiente diagrama de dispersión. La concentración de PM10 se mide en microgramos por metro cúbico ($\\mu\\text{g m}^{-3}$) y la distancia se mide en kilómetros.</p>

      <div class="diagrama-centro">
        <tlacuache-ejes width="460" height="340" x-min="0" x-max="13" y-min="0" y-max="150"
            x-step="2" y-step="20" x-label="Distancia (km)" y-label="Concentración de PM10 (μg m⁻³)" grid="both">
          <tlacuache-plot points="0.6,128; 1.2,115; 2.6,103; 4.2,89; 5.5,92; 6.2,80; 7.5,72; 8.6,74; 10.5,65; 12.2,62" point-style="dot" color="black" size="2.5"></tlacuache-plot>
        </tlacuache-ejes>
      </div>

      <p>Sus datos también se muestran en la siguiente tabla.</p>

      <table class="ib-table">
        <tr>
          <th>Distancia ($x$)</th>
          <td>$0.6$</td><td>$1.2$</td><td>$2.6$</td><td>$a$</td><td>$5.5$</td><td>$6.2$</td><td>$7.5$</td><td>$8.6$</td><td>$10.5$</td><td>$12.2$</td>
        </tr>
        <tr>
          <th>Concentración de PM10 ($y$)</th>
          <td>$128$</td><td>$115$</td><td>$103$</td><td>$89$</td><td>$92$</td><td>$80$</td><td>$72$</td><td>$b$</td><td>$65$</td><td>$62$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Utilice el diagrama de dispersión para <strong>hallar</strong> el valor de $a$ y el de $b$ en la tabla.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) $\\bar{x}$, la distancia media desde la central eléctrica;</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) $\\bar{y}$, la concentración media de PM10;</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(iii) $r$, el coeficiente de correlación momento-producto de Pearson.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> la ecuación de la recta de regresión de $y$ sobre $x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>La escuela de Ernesto está situada a $14\\text{ km}$ de la central eléctrica. Él utiliza la ecuación de la recta de regresión para estimar la concentración de PM10 en el aire de su escuela.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) (i) <strong>Calcule</strong> el valor de la estimación de Ernesto.</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Indique</strong> si la estimación de Ernesto es fiable. <strong>Justifique</strong> su respuesta.</div>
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
