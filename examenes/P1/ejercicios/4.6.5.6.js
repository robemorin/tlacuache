import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.5. Prueba t de Student para medias",
    titulo: "Diagrama de caja y prueba t de Student de satisfacción",
    tipo: 1,
    puntos: 8,
    traza: "2023NOVAISL01-TZ2-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El Sr. Kelly es profesor de historia. Después de calificar sus exámenes finales, crea el siguiente diagrama de caja y bigotes para comparar las calificaciones de sus dos clases.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div style="font-family:Arial;font-size:0.85rem;font-weight:700;margin-bottom:2px;">Clase A</div>
        <tlacuache-cuartil q="[52,72,80,85,99]" lim="50,100,10" d="10" dd="2" dim="110,460" xlabel=""></tlacuache-cuartil>
        <div style="font-family:Arial;font-size:0.85rem;font-weight:700;margin-top:4px;margin-bottom:2px;">Clase B</div>
        <tlacuache-cuartil q="[62,67,75,86,92]" lim="50,100,10" d="10" dd="2" dim="130,460" xlabel="Calificaciones del examen"></tlacuache-cuartil>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Identifique</strong> cuáles <strong>dos</strong> de las siguientes afirmaciones <strong>deben</strong> ser verdaderas según el diagrama de caja y bigotes. Indique sus elecciones colocando marcas de verificación ($\\checkmark$) en la segunda columna de la siguiente tabla.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <table class="ib-table" style="width:92%;">
        <tr>
          <th>Afirmación</th>
          <th style="width:110px;">Verdadera ($\\checkmark$)</th>
        </tr>
        <tr>
          <td class="izq">Un mayor porcentaje de estudiantes en la Clase B obtuvo una calificación menor que $70$ en el examen que en la Clase A.</td>
          <td></td>
        </tr>
        <tr>
          <td class="izq">Los datos de la Clase B siguen una distribución normal.</td>
          <td></td>
        </tr>
        <tr>
          <td class="izq">Más estudiantes en la Clase A obtuvieron una calificación mayor que $90$ en el examen que en la Clase B.</td>
          <td></td>
        </tr>
        <tr>
          <td class="izq">El rango intercuartil de la Clase A es menor que el rango intercuartil de la Clase B.</td>
          <td></td>
        </tr>
      </table>
      <p>Al final del año, el Sr. Kelly encuestó a una muestra aleatoria de estudiantes de cada una de sus dos clases numerosas para determinar qué tan satisfechos estaban con su enseñanza. Cada estudiante seleccionó de forma independiente un valor del $1$ al $10$, donde $1$ significa nada satisfecho y $10$ muy satisfecho. Los datos recopilados se muestran a continuación:</p>
      <table class="ib-table">
        <tr>
          <th>Clase A</th>
          <td>$6$</td><td>$9$</td><td>$8$</td><td>$10$</td><td>$1$</td><td>$9$</td><td>$10$</td><td>$9$</td><td>$8$</td><td>$4$</td>
        </tr>
        <tr>
          <th>Clase B</th>
          <td>$7$</td><td>$5$</td><td>$3$</td><td>$4$</td><td>$3$</td><td>$8$</td><td>$6$</td><td>$7$</td><td colspan="2" style="background:#f1f5f9;"></td>
        </tr>
      </table>
      <p>El Sr. Kelly cree que no hubo diferencia en la satisfacción general entre las dos clases. Supone que los datos provienen de una población que puede modelarse mediante una distribución normal y propone realizar una prueba $t$ con un nivel de significación del $5\\%$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> las hipótesis nula y alternativa para su prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor $p$ para su prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Escriba</strong> la conclusión de la prueba. <strong>Dé una razón</strong> para su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="18" color="gray" alto="28"></tlacuache-renglon>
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
