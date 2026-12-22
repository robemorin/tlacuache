import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.1. Operaciones numéricas",
    seccion: "1.1.2. Cifras significativas y lugares decimales",
    titulo: "Cálculo de volumen, redondeo y notación científica",
    tipo: 1,
    puntos: 6,
    traza: "2018NOVStudiesSL01-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El volumen, $V$, de una semiesfera viene dado por la fórmula</p>
      $$V = \\sqrt{\\frac{4S^3}{243\\pi}},$$
      <p>donde $S$ es el área total de la superficie.</p>
      <p>El área total de la superficie de una semiesfera dada es igual a $350\\text{ cm}^2$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> el volumen en $\\text{cm}^3$ de esta semiesfera. Dé la respuesta redondeando a <strong>un lugar decimal</strong>.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> la respuesta dada en el apartado (a) redondeando al número entero más próximo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> la respuesta dada en el <strong>apartado (b)</strong> en la forma $a \\times 10^k$, donde $1 \\le a < 10$ y $k \\in \\mathbb{Z}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuesta:</div>
        <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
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
