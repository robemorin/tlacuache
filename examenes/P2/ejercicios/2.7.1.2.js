import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.7. Modelos cúbicos y de potencia",
    seccion: "2.7.1. Modelos cúbicos y de variación",
    titulo: "Regresión log-log y ajuste a modelo potencial y = kx^n",
    tipo: 1,
    puntos: 13,
    traza: "2018MAYMSL02-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 13]</div>
      </div>
      <p><strong>${i}.</strong> La siguiente tabla muestra valores de $\\ln x$ y de $\\ln y$.</p>

      <table class="ib-table">
        <tr>
          <th>$\\ln x$</th>
          <td>$1.10$</td>
          <td>$2.08$</td>
          <td>$4.30$</td>
          <td>$6.03$</td>
        </tr>
        <tr>
          <th>$\\ln y$</th>
          <td>$5.63$</td>
          <td>$5.22$</td>
          <td>$4.18$</td>
          <td>$3.41$</td>
        </tr>
      </table>

      <p>La relación entre $\\ln x$ y $\\ln y$ puede modelizarse mediante la ecuación de regresión $\\ln y = a\\ln x + b$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el valor de $a$ y el de $b$.</div>
        <div class="apartado-pts">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Utilice la ecuación de regresión para <strong>estimar</strong> el valor de $y$ cuando $x = 3.57$.</div>
        <div class="apartado-pts">[3]</div>
      </div>

      <p>La relación entre $x$ e $y$ puede modelizarse usando la fórmula $y = k x^n$, donde $k \\ne 0$, $n \\ne 0$, $n \\ne 1$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Expresando $\\ln y$ en función de $\\ln x$, <strong>halle</strong> el valor de $n$ y el de $k$.</div>
        <div class="apartado-pts">[7]</div>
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
