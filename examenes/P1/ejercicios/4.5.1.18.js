import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Distribución de probabilidad discreta y valor esperado",
    tipo: 1,
    puntos: 6,
    traza: "2012NOVMSL01-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente tabla muestra la distribución de probabilidad de una variable aleatoria discreta $X$.</p>
      <table class="ib-table">
        <tr>
          <th>$x$</th>
          <td>$0$</td>
          <td>$2$</td>
          <td>$5$</td>
          <td>$9$</td>
        </tr>
        <tr>
          <th>$\\text{P}(X = x)$</th>
          <td>$0.3$</td>
          <td>$k$</td>
          <td>$2k$</td>
          <td>$0.1$</td>
        </tr>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Halle</strong> el valor de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Halle</strong> $\\text{E}(X)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="12"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $\\sum p = 1 \\implies 0.3 + k + 2k + 0.1 = 1 \\implies 0.4 + 3k = 1 \\implies 3k = 0.6 \\implies k = 0.2$</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) A1 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $\\text{E}(X) = 0(0.3) + 2(0.2) + 5(0.4) + 9(0.1) = 0.4 + 2.0 + 0.9 = 3.3$</span><span style="font-weight:700; white-space:nowrap;">(A1) (A1) A1 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
