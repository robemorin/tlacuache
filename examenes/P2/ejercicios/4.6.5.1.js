import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.5. Prueba t de Student para medias",
    titulo: "Prueba t de Student, muestreo y transformación lineal de notas",
    tipo: 1,
    puntos: 13,
    traza: "2022MAYAIHL02-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-tag">2022MAYAIHL02-TZ1-03</span>
      </div>
      <p><strong>${i}.</strong> Un director desea comparar a los alumnos de su colegio con un estándar nacional. Decide aplicar un examen a ocho alumnos compuestos por cuatro niños y cuatro niñas. Uno de los profesores se ofrece a buscar voluntarios de su clase.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Indique</strong> el tipo de muestreo que mejor describe el método utilizado por el director.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>Las calificaciones sobre $40$ de los alumnos que presentaron el examen son:</p>
      <p style="text-align: center;">$25,\\; 29,\\; 38,\\; 37,\\; 12,\\; 18,\\; 27,\\; 31.$</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Para los ocho alumnos, <strong>halle</strong></div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) la calificación media.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) la desviación típica de las calificaciones.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>La calificación del estándar nacional es $25.2$ sobre $40$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Realice</strong> una prueba apropiada con un nivel de significación del $5\\%$ para determinar si las calificaciones medias obtenidas por los alumnos del colegio son mayores que el estándar nacional. Puede suponerse que las calificaciones provienen de una población normal.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Indique</strong> una razón por la cual la prueba podría no ser válida.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>Dos alumnos adicionales presentan el examen en una fecha posterior y la calificación media de los diez alumnos es $28.1$, con una desviación típica de $8.4$.</p>
      <p>Para un análisis posterior, se obtiene una puntuación estandarizada sobre $100$ para los diez alumnos multiplicando las calificaciones por $2$ y sumando $20$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) Para los diez alumnos, <strong>halle</strong></div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) su puntuación estandarizada media.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) la desviación típica de su puntuación estandarizada.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
