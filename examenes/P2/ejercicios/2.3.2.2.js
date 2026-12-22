import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Función cuadrática: simetría, vértice, gráfica y derivada",
    tipo: 1,
    puntos: 16,
    traza: "2019NOVStudiesSL02-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El gráfico de la función cuadrática $f(x) = \\dfrac{1}{2}(x - 2)(x + 8)$ corta al eje $y$ en $(0, c)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el valor de $c$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>El vértice de la función es $(-3, -12.5)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> la ecuación del eje de simetría del gráfico.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>La ecuación $f(x) = 12$ tiene dos soluciones. La primera solución es $x = -10$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Utilice la simetría</strong> del gráfico para mostrar que la segunda solución es $x = 4$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Escriba</strong> las intersecciones con el eje $x$ del gráfico.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) En papel milimetrado, <strong>dibuje con precisión</strong> el gráfico de $y = f(x)$ para $-10 \\le x \\le 4$ y $-14 \\le y \\le 14$. Utilice una escala de $1\\text{ cm}$ para representar $1$ unidad en el eje $x$ y $1\\text{ cm}$ para representar $2$ unidades en el eje $y$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>Sea $T$ la tangente en $x = -3$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (f)
          <div class="subapartado">(i) <strong>Escriba</strong> la ecuación de $T$.</div>
          <div class="subapartado">(ii) En el mismo gráfico, <strong>dibuje con precisión</strong> la tangente $T$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) Sabiendo que $f(a) = 5.5$ y que $f'(a) = -6$, <strong>indique</strong> si la función $f$ es creciente o decreciente en $x = a$. <strong>Dé una razón</strong> que justifique su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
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
