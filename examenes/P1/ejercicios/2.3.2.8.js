import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Simetría, signos de coeficientes e intervalo decreciente",
    tipo: 1,
    puntos: 6,
    traza: "2020NOVStudiesSL01-TZ0-11"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La figura muestra el gráfico de la función cuadrática $f(x) = ax^2 + bx + c$, cuyo vértice es $(-2, 10)$.</p>
      <div class="diagrama-centro">
        <tlacuache-ejes width="320" height="220" x-min="-8" x-max="4" y-min="-4" y-max="12"
            x-step="2" y-step="2" x-label="x" y-label="y" grid="none">
          <tlacuache-plot fn="-0.625*(x+2)^2 + 10" color="black" stroke-width="2"></tlacuache-plot>
          <tlacuache-plot points="-2,10" point-style="dot" color="black" size="3"></tlacuache-plot>
        </tlacuache-ejes>
      </div>
      <p>La ecuación $f(x) = k$ tiene dos soluciones. Una de esas soluciones es $x = 2$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la otra solución de $f(x) = k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Complete</strong> la siguiente tabla poniendo un tic ($\\checkmark$) para indicar si los parámetros desconocidos $a$ y $b$ son positivos, iguales a cero o negativos. Se ha completado a modo de ejemplo la fila correspondiente a $c$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <table class="ib-table">
        <tr><th></th><th>Positivo</th><th>Cero</th><th>Negativo</th></tr>
        <tr><td>$a$</td><td></td><td></td><td></td></tr>
        <tr><td>$b$</td><td></td><td></td><td></td></tr>
        <tr><td>$c$</td><td>$\\checkmark$</td><td></td><td></td></tr>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Indique</strong> los valores de $x$ para los que $f(x)$ es decreciente.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas (apartados (a) y (c)):</div>
        <tlacuache-renglon n="4" color="gray" alto="28"></tlacuache-renglon>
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
