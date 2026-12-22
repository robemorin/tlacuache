import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Recta de regresión lineal, predicción y punto medio",
    tipo: 1,
    puntos: 7,
    traza: "2021MAYAASL02-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 7]</span>
    </div>

    <p><strong>${i}.</strong> La siguiente tabla muestra los datos recogidos en un experimento.</p>

    <table class="tabla-ib">
      <tr>
        <th>$x$</th>
        <td>$3.3$</td>
        <td>$6.9$</td>
        <td>$11.9$</td>
        <td>$13.4$</td>
        <td>$17.8$</td>
        <td>$19.6$</td>
        <td>$21.8$</td>
        <td>$25.3$</td>
      </tr>
      <tr>
        <th>$y$</th>
        <td>$6.3$</td>
        <td>$8.1$</td>
        <td>$8.4$</td>
        <td>$11.6$</td>
        <td>$10.3$</td>
        <td>$12.9$</td>
        <td>$13.1$</td>
        <td>$17.3$</td>
      </tr>
    </table>

    <p>Los datos también se representan en el siguiente diagrama de dispersión.</p>

    <div class="figura-box">
      <tlacuache-ejes width="420" height="320" x-min="0" x-max="30" y-min="0" y-max="25"
          x-step="5" y-step="5" x-label="x" y-label="y" grid="both">
        <tlacuache-plot points="3.3,6.3; 6.9,8.1; 11.9,8.4; 13.4,11.6; 17.8,10.3; 19.6,12.9; 21.8,13.1; 25.3,17.3" point-style="dot" color="black" size="2.2"></tlacuache-plot>
      </tlacuache-ejes>
    </div>

    <p>La relación entre $x$ e $y$ se puede modelizar mediante la recta de regresión de $y$ sobre $x$ con ecuación $y = ax + b$, donde $a, b \\in \\mathbb{R}$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> <strong>Escriba</strong> el valor de $a$ y el valor de $b$.</div>
      <span class="puntos">[2]</span>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> <strong>Utilice</strong> este modelo para predecir el valor de $y$ cuando $x = 18$.</div>
      <span class="puntos">[2]</span>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span> <strong>Escriba</strong> el valor de $\\bar{x}$ y el valor de $\\bar{y}$.</div>
      <span class="puntos">[1]</span>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(d)</span> <strong>Dibuje con precisión</strong> la recta de mejor ajuste en el diagrama de dispersión.</div>
      <span class="puntos">[2]</span>
    </div>

    <div class="respuesta-box respuesta-pagina-aparte">
      <div class="continuacion-label">(Continuación pregunta 2)</div>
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
