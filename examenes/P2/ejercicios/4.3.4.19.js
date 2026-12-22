import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Regresión lineal y predicción de piezas de rompecabezas",
    tipo: 1,
    puntos: 6,
    traza: "2019MAYMSL02-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 6]</span>
      </div>

      <p><strong>${i}.</strong> Un rompecabezas consta de muchas piezas de diferentes formas que encajan entre sí para formar una imagen.</p>
      <p>Jill está armando un rompecabezas de $1000$ piezas. Comenzó separando las piezas de borde de las piezas interiores. Seis veces se detuvo y contó cuántas piezas de cada tipo había encontrado. La siguiente tabla muestra esta información.</p>

      <table class="datos">
        <tr>
          <th>Piezas de borde ($x$)</th>
          <td>16</td>
          <td>31</td>
          <td>39</td>
          <td>55</td>
          <td>84</td>
          <td>115</td>
        </tr>
        <tr>
          <th>Piezas interiores ($y$)</th>
          <td>89</td>
          <td>239</td>
          <td>297</td>
          <td>402</td>
          <td>580</td>
          <td>802</td>
        </tr>
      </table>

      <p>Jill modela la relación entre estas variables utilizando la ecuación de regresión $y = ax + b$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span> <strong>Escriba</strong> el valor de $a$ y el de $b$.</div>
        <span class="puntos">[3]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span> <strong>Utilice</strong> el modelo para predecir cuántas piezas de borde había encontrado cuando había clasificado un <strong>total</strong> de $750$ piezas.</div>
        <span class="puntos">[3]</span>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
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
