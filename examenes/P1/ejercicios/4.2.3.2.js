import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.3. Medidas de tendencia central (media, mediana, moda)",
    titulo: "Cálculo de frecuencia desconocida a partir de la media",
    tipo: 1,
    puntos: 4,
    traza: "2023MAYAISL01-TZ2-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente tabla de distribución de frecuencias muestra las calificaciones de un examen para un grupo de estudiantes.</p>
      <table class="ib-table">
        <tr>
          <th>Calificación</th><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td>
        </tr>
        <tr>
          <th>Frecuencia</th><td>$1$</td><td>$4$</td><td>$7$</td><td>$9$</td><td>$p$</td><td>$9$</td><td>$4$</td>
        </tr>
      </table>
      <p>Para esta distribución, la calificación media es $4.5$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> el número total de estudiantes en función de $p$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el valor de $p$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="13" color="gray" alto="28"></tlacuache-renglon>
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
