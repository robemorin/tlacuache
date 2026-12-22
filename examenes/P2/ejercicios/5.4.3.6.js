import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.3. Área bajo la curva",
    titulo: "Máximo local, raíz y área bajo curva con calculadora",
    tipo: 1,
    puntos: 6,
    traza: "2022NOVAASL02-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 6]</span>
      </div>

      <p><strong>${i}.</strong> La función $f$ viene dada por $f(x) = \\ln(x\\text{e}^x + 1) - x^4$, para $0 \\le x \\le 2$. En la siguiente figura se muestra el gráfico de $f$.</p>

      <div class="figura-box">
        <tlacuache-ejes width="360" height="260" x-min="-0.2" x-max="2.2" y-min="-14.5" y-max="2.5"
            x-step="1" y-step="2" x-label="x" y-label="y" grid="none">
          <tlacuache-plot fn="log(x*exp(x) + 1) - x^4" color="black" stroke-width="2" x-min="0" x-max="2"></tlacuache-plot>
          <tlacuache-plot points="0.7085,0.6396; 1.0989,0" point-style="dot" color="black" size="3"></tlacuache-plot>
        </tlacuache-ejes>
        <div style="font-size:0.85rem; margin-top:4px;"><em>Nota:</em> $\\text{A}$ es el máximo local y $\\text{B}$ es el corte con el eje $x$ para $x > 0$.</div>
      </div>

      <p>El gráfico de $f$ tiene un máximo local en el punto $\\text{A}$, y corta al eje $x$ en el origen y en el punto $\\text{B}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span><strong>Halle</strong> las coordenadas de $\\text{A}$.</div>
        <div class="puntos">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span><strong>Halle</strong> la coordenada $x$ de $\\text{B}$.</div>
        <div class="puntos">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span><strong>Halle</strong> el área total de la región que está delimitada por el gráfico de $f$, el eje $x$ y la recta $x = 2$.</div>
        <div class="puntos">[3]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="8" color="gray" alto="28"></tlacuache-renglon>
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
