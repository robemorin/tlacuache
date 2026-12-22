import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.3. Medidas de tendencia central (media, mediana, moda)",
    titulo: "Mediana y desviación estándar en tabla de frecuencias",
    tipo: 1,
    puntos: 4,
    traza: "2022MAYAASL02-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 4]</div>
    </div>

    <p><strong>${i}.</strong> El número de horas que un grupo de alumnos dedica a hacer ejercicio cada semana se muestra en la siguiente tabla.</p>

    <table class="tabla-ib">
      <thead>
        <tr>
          <th>Tiempo de ejercicio<br>(en horas)</th>
          <th>Número de<br>alumnos</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>$2$</td><td>$5$</td></tr>
        <tr><td>$3$</td><td>$1$</td></tr>
        <tr><td>$4$</td><td>$4$</td></tr>
        <tr><td>$5$</td><td>$3$</td></tr>
        <tr><td>$6$</td><td>$x$</td></tr>
      </tbody>
    </table>

    <p>La mediana es $4.5$ horas.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span><strong>Halle</strong> el valor de $x$.</div>
      <div class="puntos">[2]</div>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span><strong>Halle</strong> la desviación estándar.</div>
      <div class="puntos">[2]</div>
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
