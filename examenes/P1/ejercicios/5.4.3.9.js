import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.3. Área bajo la curva",
    titulo: "Forma canónica de cuadrática y área bajo la curva",
    tipo: 1,
    puntos: 15,
    traza: "2012MAYMSL01-TZ2-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p class="nota-no-escribir"><strong>${i}.</strong> NO escriba soluciones en esta página.</p>
      <div class="seccion-titulo">SECCIÓN B</div>
      <p class="seccion-instruccion">Conteste <strong>todas</strong> las preguntas en las hojas de respuestas provistas. Empiece cada pregunta en una página nueva.</p>

      <p>El siguiente diagrama muestra el gráfico de una función cuadrática $f$, para $0 \\le x \\le 4$.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="380" height="280" x-min="0" x-max="4.4" y-min="0" y-max="15"
            x-step="1" y-step="5" x-label="x" y-label="y" grid="none">
          <tlacuache-plot fn="3*(x-2)^2 + 1" x-min="0" x-max="4" color="black" stroke-width="2"></tlacuache-plot>
          <tlacuache-plot points="0,13; 2,1" point-style="dot" color="black" size="3"></tlacuache-plot>
        </tlacuache-ejes>
      </div>

      <p>El gráfico pasa por el punto $\\text{P}(0, 13)$ y su vértice es el punto $\\text{V}(2, 1)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) &nbsp;La función se puede escribir de la forma $f(x) = a(x - h)^2 + k$.<br>
          <span class="subapartado">(i) &nbsp;<strong>Escriba</strong> el valor de $h$ y el de $k$.</span><br>
          <span class="subapartado">(ii) &nbsp;<strong>Muestre que</strong> $a = 3$.</span>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp;<strong>Halle</strong> $f(x)$, dando su respuesta de la forma $Ax^2 + Bx + C$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp;<strong>Calcule</strong> el área encerrada por el gráfico de $f$, el eje $x$, y las rectas $x = 2$ y $x = 4$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[8]</div>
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
