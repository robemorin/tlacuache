import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.2. Cálculo diferencial",
    seccion: "5.2.2. La derivada como gradiente y tasa de cambio instantánea",
    titulo: "Parámetros de función cuadrática dada su tangente",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYStudiesSL01-TZ1-11"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere la función $f(x) = ax^2 + c$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $f'(x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <p>El punto $\\text{A}(-2, 5)$ pertenece al gráfico de $y = f(x)$. La pendiente de la tangente a este gráfico en $\\text{A}$ es $-6$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $a$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor de $c$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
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
