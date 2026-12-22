import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.2. Integral definida",
    titulo: "Transformación cuadrática y distancia por integral",
    tipo: 1,
    puntos: 7,
    traza: "2011NOVMSL02-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(t) = 2t^2 + 7$, donde $t > 0$. La función $v$ se obtiene al transformar el gráfico de $f$ mediante:</p>
      <ul style="margin-top:4px; margin-bottom:10px;">
        <li>un estiramiento de factor de escala $\\dfrac{1}{3}$ paralelo al eje $y$,</li>
        <li>seguido de una traslación de vector $\\begin{pmatrix} 2 \\\\ -4 \\end{pmatrix}$.</li>
      </ul>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $v(t)$, expresando su respuesta en la forma $a(t - b)^2 + c$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Una partícula se mueve en línea recta de modo que su velocidad en $\\text{m s}^{-1}$, en el instante $t$ segundos, viene dada por $v$. <strong>Halle</strong> la distancia que recorre la partícula entre $t = 5.0$ y $t = 6.8$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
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
