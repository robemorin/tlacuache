import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.1. Puntos máximos y mínimos locales",
    titulo: "Función cúbica: mínimo local y sistema de ecuaciones",
    tipo: 1,
    puntos: 13,
    traza: "2012MAYMSL02-TZ2-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p class="nota-hojas"><strong>${i}.</strong> NO escriba las soluciones en esta página.</p>
      <p>Sea $f(x) = ax^3 + bx^2 + c$, donde $a$, $b$ y $c$ son números reales. La gráfica de $f$ pasa por el punto $(2, 9)$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Muestre que</strong> $8a + 4b + c = 9$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>La gráfica de $f$ tiene un mínimo local en $(1, 4)$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> otras dos ecuaciones en $a$, $b$ y $c$, dando sus respuestas en una forma similar a la del apartado (a).</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[7]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor de $a$, de $b$ y de $c$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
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
