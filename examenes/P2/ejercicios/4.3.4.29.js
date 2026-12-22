import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Recta de regresión lineal y correlación de Pearson",
    tipo: 1,
    puntos: 5,
    traza: "2023MAYAASL02-TZ2-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="max-mark">[Puntuación máxima: 5]</div>
    </div>

    <p><strong>${i}.</strong> Un botánico está llevando a cabo un experimento para estudiar el crecimiento de las plantas.</p>
    <p>Se miden las alturas de las plantas en siete días diferentes.</p>
    <p>La siguiente tabla muestra el número de días, $d$, que ha estado en marcha el experimento y la altura media, $h\\,\\text{cm}$, de las plantas en cada uno de esos días.</p>

    <table class="datos">
      <tr>
        <th>Número de días ($d$)</th>
        <td>2</td><td>5</td><td>13</td><td>24</td><td>33</td><td>37</td><td>42</td>
      </tr>
      <tr>
        <th>Altura media ($h$)</th>
        <td>10</td><td>16</td><td>30</td><td>59</td><td>76</td><td>79</td><td>82</td>
      </tr>
    </table>

    <div class="inciso">
      <div class="inciso-texto">(a) La recta de regresión de $h$ sobre $d$ para estos datos puede escribirse de la forma $h = ad + b$.<br><strong>Halle</strong> el valor de $a$ y el valor de $b$.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Escriba</strong> el valor del coeficiente de correlación momento-producto de Pearson, $r$.</div>
      <div class="inciso-puntaje">[1]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(c) Utilice su recta de regresión para <strong>estimar</strong> la altura media de las plantas cuando el experimento lleva 20 días en marcha.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="12" color="gray" alto="26"></tlacuache-renglon>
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
