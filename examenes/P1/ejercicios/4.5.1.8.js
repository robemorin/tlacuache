import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Valor esperado y cálculo de premio en juego justo",
    tipo: 1,
    puntos: 7,
    traza: "2015MAYMSL01-TZ2-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una bolsa contiene fichas negras y blancas. Rose paga $\\$10$ para jugar un juego en el que extrae una ficha de la bolsa. La siguiente tabla muestra la probabilidad de elegir cada color de ficha.</p>

    <table class="tabla-ib">
      <tr>
        <th>Resultado</th>
        <td>negra</td>
        <td>blanca</td>
      </tr>
      <tr>
        <th>Probabilidad</th>
        <td>$0.4$</td>
        <td>$0.6$</td>
      </tr>
    </table>

    <p>Rose no recibe dinero si extrae una ficha blanca, y recibe $\\$k$ si extrae una ficha negra. El juego es justo. <strong>Halle</strong> el valor de $k$.</p>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Juego justo $\\implies 0.4(k) + 0.6(0) = 10$ (o $0.4(k - 10) + 0.6(-10) = 0$)</span><span style="font-weight:700; white-space:nowrap;">(M1)(A2)(A2)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$k = \\dfrac{10}{0.4} = 25$</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 N3 [7]</span></div>
    </div>

    <div class="ms-seccion">SECCIÓN B
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
