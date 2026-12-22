import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Simetría y probabilidades en distribución normal",
    tipo: 1,
    puntos: 6,
    traza: "2019NOVMSL01-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 6]</span>
      </div>

      <p><strong>${i}.</strong> Las variables $X$ e $Y$ siguen una distribución normal, con $X \\sim \\text{N}(14,\\, a^2)$ e $Y \\sim \\text{N}(22,\\, a^2)$, $a > 0$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span> <strong>Halle</strong> $b$ de modo que se cumpla que $\\text{P}(X > b) = \\text{P}(Y < b)$.</div>
        <span class="puntos">[2]</span>
      </div>

      <p>Se sabe que $\\text{P}(X > 20) = 0.112$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span> <strong>Halle</strong> $\\text{P}(16 < Y < 28)$.</div>
        <span class="puntos">[4]</span>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="13" color="gray" alto="28"></tlacuache-renglon>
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
