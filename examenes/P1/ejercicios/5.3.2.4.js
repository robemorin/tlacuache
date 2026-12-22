import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Derivada y optimización de beneficio mensual (jarrones)",
    tipo: 1,
    puntos: 6,
    traza: "2019MAYStudiesSL01-TZ2-15"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un alfarero vende $x$ jarrones al mes.</p>
      <p>Su beneficio mensual en dólares australianos (AUD) puede modelizarse mediante</p>
      $$P(x) = -\\frac{1}{5}x^3 + 7x^2 - 120, \\quad x \\ge 0.$$
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el valor de $P$ si no se venden jarrones.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Derive</strong> $P(x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>A partir de lo anterior</strong>, <strong>halle</strong> el número de jarrones que maximizará el beneficio.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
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
