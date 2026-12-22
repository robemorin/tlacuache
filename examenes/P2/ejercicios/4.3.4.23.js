import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Regresión lineal y correlación: tiempo de espera en cafetería",
    tipo: 1,
    puntos: 6,
    traza: "2021MAYAASL02-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 6]</span>
    </div>

    <p><strong>${i}.</strong> 
      En una cafetería, el tiempo de espera desde que uno pide un café hasta que se lo sirven depende del número de clientes que ya han pedido un café y están esperando a que se lo sirvan.
    </p>
    <p>
      Sarah, que es cliente habitual, va a la cafetería cinco días seguidos. La siguiente tabla muestra el número de clientes ($x$) que han pedido un café antes que Sarah y están esperando a que se lo sirvan, y el tiempo de espera de Sarah ($y$ minutos).
    </p>

    <table class="tabla-ib">
      <tr>
        <th style="text-align:left;">Número de clientes ($x$)</th>
        <td>$3$</td>
        <td>$9$</td>
        <td>$11$</td>
        <td>$10$</td>
        <td>$5$</td>
      </tr>
      <tr>
        <th style="text-align:left;">Tiempo de espera de Sarah ($y$)</th>
        <td>$6$</td>
        <td>$10$</td>
        <td>$12$</td>
        <td>$11$</td>
        <td>$6$</td>
      </tr>
    </table>

    <p>La relación entre $x$ e $y$ se puede modelizar mediante una recta de regresión de $y$ sobre $x$, de ecuación $y = ax + b$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span></div>
      <span class="puntos"></span>
    </div>
    <div class="subapartado">
      <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(i)</span> <strong>Halle</strong> el valor de $a$ y el valor de $b$.</div>
      <span class="puntos"></span>
    </div>
    <div class="subapartado">
      <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(ii)</span> <strong>Escriba</strong> el valor del coeficiente de correlación momento-producto de Pearson ($r$).</div>
      <span class="puntos">[3]</span>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> <strong>Interprete</strong>, en el contexto de la pregunta, el valor de $a$ que halló en el subapartado (a)(i).</div>
      <span class="puntos">[1]</span>
    </div>

    <p>Sarah acude a esa cafetería unos días más tarde para pedir un café. Hay siete clientes que ya han pedido un café y están esperando a que se lo sirvan.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span> <strong>Utilice</strong> el resultado del subapartado (a)(i) para <strong>estimar</strong> el tiempo de espera que tendrá Sarah hasta que le sirvan el café.</div>
      <span class="puntos">[2]</span>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="7" color="gray" alto="28"></tlacuache-renglon>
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
