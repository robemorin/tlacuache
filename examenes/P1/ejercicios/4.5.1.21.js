import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Tabla de frecuencias, probabilidad y valor esperado",
    tipo: 1,
    puntos: 6,
    traza: "2023MAYAASL01-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 6]</span>
      </div>

      <p><strong>${i}.</strong> Un lunes en un parque de atracciones, se seleccionó al azar una muestra de $40$ visitantes cuando salían del parque. Se les preguntó cuántas veces ese día habían subido a una atracción llamada <em>El Dragón</em>. Esta información se resume en la siguiente tabla de frecuencias.</p>

      <table class="tabla-ib">
        <thead>
          <tr>
            <th>Número de veces en <em>El Dragón</em></th>
            <th>Frecuencia</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>0</td><td>6</td></tr>
          <tr><td>1</td><td>16</td></tr>
          <tr><td>2</td><td>13</td></tr>
          <tr><td>3</td><td>2</td></tr>
          <tr><td>4</td><td>3</td></tr>
        </tbody>
      </table>

      <p>Se puede suponer que esta muestra es representativa de todos los visitantes del parque para el día siguiente.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span>Para el día siguiente, martes, <strong>estime</strong></div>
        <div class="puntos"></div>
      </div>
      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(i)</span>la probabilidad de que un visitante elegido al azar suba a <em>El Dragón</em>;</div>
        <div class="puntos"></div>
      </div>
      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(ii)</span>el número esperado de veces que un visitante subirá a <em>El Dragón</em>.</div>
        <div class="puntos">[4]</div>
      </div>

      <p>Se sabe que $1\\,000$ visitantes asistirán al parque de atracciones el martes. <em>El Dragón</em> puede llevar un máximo de $10$ personas cada vez que funciona.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span><strong>Estime</strong> el número mínimo de veces que debe funcionar <em>El Dragón</em> para satisfacer la demanda.</div>
        <div class="puntos">[2]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="9" color="gray" alto="28"></tlacuache-renglon>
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
