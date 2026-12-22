import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Regresión lineal y correlación para ventas",
    tipo: 1,
    puntos: 6,
    traza: "2015MAYMSL02-TZ2-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente tabla muestra las ventas, $y$ millones de dólares, de una empresa, $x$ años después de su apertura.</p>
    <table class="tabla-ib">
      <tr>
        <th>Tiempo desde la apertura ($x$ años)</th>
        <td>2</td><td>4</td><td>6</td><td>8</td><td>10</td>
      </tr>
      <tr>
        <th>Ventas ($y$ millones de dólares)</th>
        <td>12</td><td>20</td><td>30</td><td>36</td><td>52</td>
      </tr>
    </table>
    <p>La relación entre las variables se modela mediante la recta de regresión de ecuación $y = ax + b$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; (i) &nbsp; <strong>Halle</strong> el valor de $a$ y el de $b$.</div>
      <div class="inciso-puntos"></div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) &nbsp; <strong>Escriba</strong> el valor de $r$.</div>
      <div class="inciso-puntos">[4]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; <strong>A partir de lo anterior, estime</strong> las ventas en millones de dólares después de siete años.</div>
      <div class="inciso-puntos">[2]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(i) $a = 4.8$, $b = 1.2$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(ii) $r = 0.988064 \\Rightarrow r = 0.988$</span><span style="font-weight:700; white-space:nowrap;">A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $y = 4.8(7) + 1.2 = 34.8$ (millones de dólares) (aceptar $35$ y $34\\,800\\,000$)</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 [Total: 6]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
