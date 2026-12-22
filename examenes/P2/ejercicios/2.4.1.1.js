import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.4. Modelos exponenciales",
    seccion: "2.4.1. Funciones de crecimiento y decaimiento exponencial",
    titulo: "Crecimiento exponencial de dos especies de bacterias",
    tipo: 1,
    puntos: 15,
    traza: "2023MAYAISL02-TZ2-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una científica está realizando un experimento sobre el crecimiento de una determinada especie de bacterias.</p>
      <p>La población de bacterias, $P$, puede modelarse mediante la función</p>
      $$P(t) = 1200 \\times k^t, \\quad t \\ge 0,$$
      <p>donde $t$ es el número de horas transcurridas desde que comenzó el experimento y $k$ es una constante positiva.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) (i) <strong>Escriba</strong> el valor de $P(0)$.<br>
          <span class="subapartado">(ii) <strong>Interprete</strong> qué significa este valor en este contexto.</span>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Tres horas después de que comenzó el experimento, la población de bacterias es de $18\\,750$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la población de bacterias $1$ hora y $30$ minutos después de que comenzó el experimento.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>La científica realiza un segundo experimento con una especie diferente de bacterias. La población de estas bacterias, $S$, puede modelarse mediante la función</p>
      $$S(t) = 5000 \\times 1.65^t, \\quad t \\ge 0,$$
      <p>donde $t$ es el número de horas transcurridas desde que comenzaron ambos experimentos.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> el valor de $t$ cuando las dos poblaciones de bacterias son iguales.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Se tardan $2$ horas y $m$ minutos para que el número de bacterias en el segundo experimento alcance las $19\\,000$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Halle</strong> el valor de $m$, dando su respuesta como un número entero.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>Las bacterias del segundo experimento crecen dentro de un recipiente. La científica modela el volumen de cada bacteria en el segundo experimento como $1 \\times 10^{-18}\\text{ m}^3$, y el volumen disponible dentro del recipiente es de $2.1 \\times 10^{-5}\\text{ m}^3$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Determine</strong> cuánto tiempo tardarían las bacterias en llenar el recipiente.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
