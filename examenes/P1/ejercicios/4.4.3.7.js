import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.3. Probabilidad condicionada",
    titulo: "Probabilidad combinada y condicionada en tabla de deportes",
    tipo: 1,
    puntos: 7,
    traza: "2008MAYMSL01-TZ2-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Hay $20$ alumnos en un aula. Cada alumno practica solamente un deporte. La siguiente tabla muestra el deporte que practican y su género.</p>
      <table class="ib-table">
        <tr>
          <th></th>
          <th>Fútbol</th>
          <th>Tenis</th>
          <th>Hockey</th>
        </tr>
        <tr>
          <th>Mujer</th>
          <td>$5$</td><td>$3$</td><td>$3$</td>
        </tr>
        <tr>
          <th>Hombre</th>
          <td>$4$</td><td>$2$</td><td>$3$</td>
        </tr>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Se selecciona un alumno al azar.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) <strong>Calcule</strong> la probabilidad de que el alumno sea hombre o juegue al tenis.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) Dado que la persona seleccionada es mujer, <strong>calcule</strong> la probabilidad de que no juegue al fútbol.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Se seleccionan dos alumnos al azar. <strong>Calcule</strong> la probabilidad de que ninguno de los dos juegue al fútbol.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
