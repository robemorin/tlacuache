import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Función cuadrática en forma vértice desde gráfica",
    tipo: 1,
    puntos: 6,
    traza: "2011NOVMSL01-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f$ una función cuadrática. A continuación se muestra parte del gráfico de $f$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="360" height="250" x-min="-2" x-max="11" y-min="-1" y-max="11"
            x-step="5" y-step="5" x-label="x" y-label="y">
          <tlacuache-plot fn="0.25*(x - 4)^2 + 2" x-min="-1" x-max="9.6" color="black" stroke-width="2"></tlacuache-plot>
          <tlacuache-plot points="4,2; 0,6" point-style="dot" color="black" size="3"></tlacuache-plot>
        </tlacuache-ejes>
        <div style="font-size:0.88rem; margin-top:4px;">Vértice en $\\text{P}(4, 2)$ e intersección con el eje $y$ en $\\text{Q}(0, 6)$.</div>
      </div>
      <p>El vértice se encuentra en $\\text{P}(4, 2)$ y la intersección con el eje $y$ está en $\\text{Q}(0, 6)$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la ecuación del eje de simetría.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <p>La función $f$ se puede escribir de la forma $f(x) = a(x - h)^2 + k$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> el valor de $h$ y el valor de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> $a$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="8" color="gray" alto="26"></tlacuache-renglon>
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
