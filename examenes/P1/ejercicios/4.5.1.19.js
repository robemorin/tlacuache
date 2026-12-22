import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Distribución discreta y valor esperado de dados sesgados",
    tipo: 1,
    puntos: 16,
    traza: "2021MAYAASL01-TZ1-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 16]</span>
      </div>

      <p><strong>${i}.</strong> Se lanza un dado tetraédrico (de cuatro caras) cargado, $\\text{A}$. Sea $X$ la puntuación obtenida al lanzar el dado $\\text{A}$. La distribución de probabilidad de $X$ se muestra en la siguiente tabla.</p>

      <table class="tabla-ib">
        <tr>
          <th>$x$</th>
          <td>$1$</td>
          <td>$2$</td>
          <td>$3$</td>
          <td>$4$</td>
        </tr>
        <tr>
          <th>$\\text{P}(X = x)$</th>
          <td>$p$</td>
          <td>$p$</td>
          <td>$p$</td>
          <td>$\\dfrac{1}{2}p$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> <strong>Halle</strong> el valor de $p$.</div>
        <span class="puntos">[2]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> <strong>A partir de lo anterior</strong>, <strong>halle</strong> el valor de $\\text{E}(X)$.</div>
        <span class="puntos">[2]</span>
      </div>

      <p>Se lanza un segundo dado tetraédrico cargado, $\\text{B}$. Sea $Y$ la puntuación obtenida al lanzar el dado $\\text{B}$. La distribución de probabilidad de $Y$ viene dada en la siguiente tabla.</p>

      <table class="tabla-ib">
        <tr>
          <th>$y$</th>
          <td>$1$</td>
          <td>$2$</td>
          <td>$3$</td>
          <td>$4$</td>
        </tr>
        <tr>
          <th>$\\text{P}(Y = y)$</th>
          <td>$q$</td>
          <td>$q$</td>
          <td>$q$</td>
          <td>$r$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span> <span class="subapartado-letra">(i)</span> <strong>Indique</strong> el rango de valores posibles de $r$.</div>
        <span class="puntos"></span>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(ii)</span> <strong>A partir de lo anterior</strong>, <strong>halle</strong> el rango de valores posibles de $q$.</div>
        <span class="puntos">[3]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(d)</span> <strong>A partir de lo anterior</strong>, <strong>halle</strong> el rango de valores posibles de $\\text{E}(Y)$.</div>
        <span class="puntos">[3]</span>
      </div>

      <p>Agnes y Barbara juegan utilizando estos dados. Agnes lanza el dado $\\text{A}$ una vez y Barbara lanza el dado $\\text{B}$ una vez. La probabilidad de que la puntuación de Agnes sea menor que la puntuación de Barbara es $\\dfrac{1}{2}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(e)</span> <strong>Halle</strong> el valor de $\\text{E}(Y)$.</div>
        <span class="puntos">[6]</span>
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
