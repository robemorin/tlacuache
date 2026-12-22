import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.2. Cálculo diferencial",
    seccion: "5.2.2. La derivada como gradiente y tasa de cambio instantánea",
    titulo: "Derivada, intervalos de crecimiento y gráfica de función cúbica",
    tipo: 1,
    puntos: 16,
    traza: "2017NOVStudiesSL02-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Una función $f$ viene dada por $f(x) = (2x + 2)(5 - x^2)$.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Halle</strong> el valor <strong>exacto</strong> de cada uno de los ceros de $f$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; (i) &nbsp; <strong>Desarrolle</strong> la expresión de $f(x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp; <strong>Halle</strong> $f'(x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; <strong>Utilice</strong> la respuesta dada en el apartado (b)(ii) para hallar aquellos valores de $x$ para los cuales $f$ es creciente.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) &nbsp; <strong>Dibuje con precisión</strong> el gráfico de $f$ para $-3 \\le x \\le 3$ y $-40 \\le y \\le 20$. Utilice una escala de $2\\text{ cm}$ para representar $1$ unidad en el eje $x$ y $1\\text{ cm}$ para representar $5$ unidades en el eje $y$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>
        El gráfico de la función $g(x) = 5^x + 6x - 6$ corta al gráfico de $f$.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) &nbsp; <strong>Escriba</strong> las coordenadas del punto de intersección.</div>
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
