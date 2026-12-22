import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Correlación de Pearson y recta de regresión lineal",
    tipo: 1,
    puntos: 5,
    traza: "2021NOVAASL02-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 5]</span>
      </div>

      <p><strong>${i}.</strong> 
        En la academia de música de Lucy, ocho alumnos se presentaron al examen para el diploma de piano y obtuvieron puntuaciones sobre un máximo de 150 puntos. Para tener una referencia, Lucy decidió anotar el número promedio de horas por semana que cada alumno dijo haber practicado durante las semanas previas al examen. Estos resultados se resumen en la siguiente tabla.
      </p>

      <table class="tabla-ib">
        <tr>
          <th>Promedio de horas de práctica a la semana ($h$)</th>
          <td>28</td><td>13</td><td>45</td><td>33</td><td>17</td><td>29</td><td>39</td><td>36</td>
        </tr>
        <tr>
          <th>Puntuación obtenida en el diploma ($D$)</th>
          <td>115</td><td>82</td><td>120</td><td>116</td><td>79</td><td>101</td><td>110</td><td>121</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(a)</span><strong>Halle</strong> el coeficiente de correlación momento-producto de Pearson ($r$) para estos datos.
        </div>
        <span class="puntos">[2]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(b)</span>La relación que existe entre estas variables se puede modelizar mediante la ecuación de regresión $D = ah + b$. <strong>Escriba</strong> el valor de $a$ y el valor de $b$.
        </div>
        <span class="puntos">[1]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(c)</span>Uno de estos ocho alumnos quedó defraudado con el resultado obtenido y se arrepintió de no haber practicado más. Basándose en los datos del enunciado, <strong>determine</strong> cómo cabe esperar que hubiera cambiado su puntuación si hubiera practicado cinco horas más por semana.
        </div>
        <span class="puntos">[2]</span>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="27"></tlacuache-renglon>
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
