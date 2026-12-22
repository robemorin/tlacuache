import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.3. Probabilidad condicionada",
    titulo: "Probabilidad simple, condicionada y unión en tabla de datos",
    tipo: 1,
    puntos: 6,
    traza: "2007MAYMSL01-TZ2-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En la tabla que aparece a continuación se ha registrado el color de ojos de $97$ estudiantes.</p>
      <table class="ib-table">
        <thead>
          <tr>
            <th></th>
            <th>Marrón</th>
            <th>Azul</th>
            <th>Verde</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Hombre</th>
            <td>21</td>
            <td>16</td>
            <td>9</td>
          </tr>
          <tr>
            <th>Mujer</th>
            <td>19</td>
            <td>19</td>
            <td>13</td>
          </tr>
        </tbody>
      </table>
      <p>Se selecciona un estudiante al azar.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la probabilidad de que el estudiante seleccionado sea hombre.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> la probabilidad de que el estudiante seleccionado tenga los ojos verdes, sabiendo que se trata de una mujer.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la probabilidad de que el estudiante seleccionado tenga los ojos verdes o sea hombre.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
