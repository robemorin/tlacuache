import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.1. Frecuencias simples y acumuladas",
    titulo: "Frecuencias acumuladas, mediana y muestreo en encuesta",
    tipo: 1,
    puntos: 14,
    traza: "2021MAYAASL01-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">Sección B</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> 
        Conteste <strong>todas</strong> las preguntas en el cuadernillo de respuestas provisto (hojas aparte). Empiece una página nueva para cada respuesta.
      </p>

      <span class="puntuacion-max">[Puntuación máxima: 14]</span>
      </div>

      <p>Un colegio de gran tamaño tiene alumnos desde el curso 6 hasta el curso 12.</p>
      <p>Se escogió aleatoriamente a un grupo de $80$ alumnos del curso 12 y se les hizo una encuesta para saber cuántas horas a la semana dedica cada uno de ellos a hacer deberes. Los resultados obtenidos se representan en el siguiente gráfico de frecuencias acumuladas.</p>

      <div class="figura-box">
        <tlacuache-ejes width="460" height="320" x-min="0" x-max="24" y-min="0" y-max="80" x-step="2" y-step="10" x-label="Número de horas" y-label="Frecuencia acumulada" grid="major">
          <tlacuache-poli_fa x="2,4,6,7,8,10,12,13,14,15,16,18,20,21,22,24" y="0,1,2.5,4,6,11,20,28,40,60,67,72,74.5,76,77.5,80" color="black" lineWidth="1.8"></tlacuache-poli_fa>
        </tlacuache-ejes>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> <strong>Halle</strong> la mediana del número de horas a la semana que dedican estos alumnos del curso 12 a hacer deberes.</div>
        <span class="puntos">[2]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> Sabiendo que el $10\\%$ de estos alumnos del curso 12 dedican más de $k$ horas a la semana a hacer deberes, <strong>halle</strong> el valor de $k$.</div>
        <span class="puntos">[3]</span>
      </div>

      <p>Esta misma información aparece representada en la siguiente tabla.</p>

      <table class="tabla-ib">
        <tr>
          <th>Horas ($h$) dedicadas a hacer deberes</th>
          <td>$2 < h \\le 7$</td>
          <td>$7 < h \\le 15$</td>
          <td>$15 < h \\le 21$</td>
          <td>$21 < h \\le 24$</td>
        </tr>
        <tr>
          <th>Frecuencia</th>
          <td>$4$</td>
          <td>$p$</td>
          <td>$16$</td>
          <td>$q$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span> <strong>Halle</strong> el valor de $p$ y el valor de $q$.</div>
        <span class="puntos">[4]</span>
      </div>

      <p>En este colegio hay $320$ alumnos en el curso 12.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(d)</span> <strong>Estime</strong> el número de alumnos del curso 12 que dedican cada semana más de $15$ horas a hacer deberes.</div>
        <span class="puntos">[3]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(e)</span> <span class="subapartado-letra">(i)</span> <strong>Explique</strong> por qué es posible que este método de muestreo no ofrezca una representación precisa de la cantidad de horas que <strong>la totalidad de los alumnos</strong> de este colegio dedican a hacer deberes.</div>
        <span class="puntos"></span>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(ii)</span> <strong>Sugiera</strong> un método de muestreo más apropiado.</div>
        <span class="puntos">[2]</span>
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
