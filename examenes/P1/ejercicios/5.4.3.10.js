import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.3. Área bajo la curva",
    titulo: "Velocidad cuadrática, máximo, desplazamiento y distancia",
    tipo: 1,
    puntos: 16,
    traza: "2021NOVAASL01-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner" style="margin-top:0;">Sección B</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> 
        Conteste <strong>todas</strong> las preguntas en el cuadernillo de respuestas provisto. Empiece una página nueva para cada respuesta.
      </p>

      <span class="puntuacion-max">[Puntuación máxima: 16]</span>
      </div>

      <p>
        Una partícula $P$ se mueve a lo largo del eje $x$. La velocidad de $P$ es igual a $v\\,\\text{m s}^{-1}$ en el instante $t$ segundos, donde $v(t) = 4 + 4t - 3t^2$ para $0 \\leq t \\leq 3$. Cuando $t = 0$, $P$ se encuentra en el origen $O$.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(a)</span>
        </div>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;">
          <span class="subapartado-letra">(i)</span><strong>Halle</strong> el valor de $t$ para el que $P$ alcanza su velocidad máxima.
        </div>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;">
          <span class="subapartado-letra">(ii)</span><strong>Muestre que</strong>, en ese instante, la distancia de $P$ a $O$ es igual a $\\dfrac{88}{27}$ metros.
        </div>
        <span class="puntos">[7]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(b)</span><strong>Dibuje aproximadamente</strong> el gráfico de $v$ en función de $t$, mostrando claramente todos los puntos de intersección con los ejes que haya.
        </div>
        <span class="puntos">[4]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(c)</span><strong>Halle</strong> la distancia total que ha recorrido $P$.
        </div>
        <span class="puntos">[5]</span>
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
