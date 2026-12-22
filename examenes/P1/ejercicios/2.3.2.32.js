import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Formas cuadráticas y cinemática de velocidad cuadrática",
    tipo: 1,
    puntos: 15,
    traza: "2011MAYMSL01-TZ2-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente figura muestra parte de la gráfica de una función cuadrática $f$.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="420" height="260" x-min="-5" x-max="7" y-min="-30" y-max="270"
            x-step="2" y-step="60" x-label="x" y-label="y" grid="none">
          <tlacuache-plot fn="240 + 20*x - 10*x^2" color="black" stroke-width="2"></tlacuache-plot>
          <tlacuache-plot points="-4,0; 6,0; 0,240" point-style="dot" color="black" size="2"></tlacuache-plot>
        </tlacuache-ejes>
      </div>

      <p>Los puntos de corte con el eje $x$ son $(-4, 0)$ y $(6, 0)$, y el punto de corte con el eje $y$ es $(0, 240)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> $f(x)$ en la forma $f(x) = -10(x - p)(x - q)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> otra expresión para $f(x)$ en la forma $f(x) = -10(x - h)^2 + k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Muestre que</strong> $f(x)$ también puede escribirse en la forma $f(x) = 240 + 20x - 10x^2$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Una partícula se mueve a lo largo de una línea recta de modo que su velocidad, $v\\text{ m s}^{-1}$, en el instante $t$ segundos está dada por $v = 240 + 20t - 10t^2$, para $0 \\le t \\le 6$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) (i) <strong>Halle</strong> el valor de $t$ cuando la rapidez de la partícula es máxima.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Halle</strong> la aceleración de la partícula cuando su rapidez es cero.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[7]</div>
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
