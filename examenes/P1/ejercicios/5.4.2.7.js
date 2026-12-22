import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.2. Integral definida",
    titulo: "Cinemática polinómica: desplazamiento, aceleración y rapidez",
    tipo: 1,
    puntos: 17,
    traza: "2023MAYAASL01-TZ1-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 17]</span>
      </div>

      <p><strong>${i}.</strong> Un objeto se mueve en línea recta. Su velocidad, $v\\text{ ms}^{-1}$, en el instante $t$ segundos viene dada por $v(t) = -t^3 + \\dfrac{7}{2}t^2 - 2t + 6$, para $0 \\le t \\le 4$. El objeto se detiene por primera vez en $t = k$.</p>
      <p>El gráfico de $v$ se muestra en la siguiente figura.</p>

      <div class="figura-box">
        <tlacuache-ejes width="360" height="240" x-min="-0.5" x-max="4.5" y-min="-12" y-max="10"
            x-step="1" y-step="2" x-label="t" y-label="v" grid="none">
          <tlacuache-plot fn="-x^3 + 3.5*x^2 - 2*x + 6" color="black" stroke-width="2" x-min="0" x-max="4"></tlacuache-plot>
        </tlacuache-ejes>
      </div>

      <p>En $t = 0$, el objeto está en el origen.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span><strong>Halle</strong> el desplazamiento del objeto respecto al origen en $t = 1$.</div>
        <div class="puntos">[5]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span><strong>Halle</strong> una expresión para la aceleración del objeto.</div>
        <div class="puntos">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span><strong>A partir de lo anterior, halle</strong> la mayor rapidez alcanzada por el objeto antes de detenerse.</div>
        <div class="puntos">[5]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(d)</span><strong>Halle</strong> la mayor rapidez alcanzada por el objeto para $0 \\le t \\le 4$.</div>
        <div class="puntos">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(e)</span><strong>Escriba</strong> una expresión que represente la distancia recorrida por el objeto mientras su rapidez está aumentando. No evalúe la expresión.</div>
        <div class="puntos">[3]</div>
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
