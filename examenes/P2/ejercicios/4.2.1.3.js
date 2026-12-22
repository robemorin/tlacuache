import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.1. Frecuencias simples y acumuladas",
    titulo: "Frecuencia acumulada, tabla agrupada, media y desviación típica",
    tipo: 1,
    puntos: 16,
    traza: "2018NOVStudiesSL02-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        En el siguiente gráfico de frecuencias acumuladas se resumen las notas que obtuvieron en el examen final un grupo de 3200 alumnos de Biología.
      </p>

      <div class="diagrama-centro">
        <tlacuache-ejes width="460" height="350" x-min="0" x-max="100" y-min="0" y-max="3500"
            x-step="20" y-step="500" x-label="nota del examen" y-label="frecuencia acumulada" grid="both">
          <tlacuache-poli_fa x="0,20,38.7,40,48,60,68,76,80,100" y="0,150,450,500,800,1600,2400,2850,3000,3200" color="black" lineWidth="1.8"></tlacuache-poli_fa>
        </tlacuache-ejes>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Halle</strong>
          <div class="subapartado">(i) la mediana de las notas del examen;</div>
          <div class="subapartado">(ii) el rango intercuartil.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>

      <p>En ese grupo hubo 350 alumnos que obtuvieron en el examen la máxima calificación posible.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) <strong>Halle</strong> la nota que se necesita en el examen final para lograr la máxima calificación posible.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>La siguiente tabla de frecuencias agrupadas resume las notas que obtuvieron en el examen este grupo de alumnos.</p>

      <table class="ib-table">
        <tr>
          <th>Nota del examen ($x$)</th>
          <td>$0 &lt; x \\le 20$</td>
          <td>$20 &lt; x \\le 40$</td>
          <td>$40 &lt; x \\le 60$</td>
          <td>$60 &lt; x \\le 80$</td>
          <td>$80 &lt; x \\le 100$</td>
        </tr>
        <tr>
          <th>Frecuencia</th>
          <td>150</td>
          <td>350</td>
          <td>1100</td>
          <td>1400</td>
          <td>200</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) <strong>Escriba</strong>
          <div class="subapartado">(i) la clase modal;</div>
          <div class="subapartado">(ii) el valor central del intervalo correspondiente a la clase modal.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d) <strong>Calcule</strong> una estimación de
          <div class="subapartado">(i) la media de las notas del examen;</div>
          <div class="subapartado">(ii) la desviación típica, redondeando la respuesta a <strong>tres lugares decimales</strong>.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>El profesor establece una nota límite entre calificaciones que se encuentra a una desviación típica debajo de la media.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (e) <strong>Utilice</strong> el gráfico de frecuencias acumuladas para <strong>estimar</strong> el número de alumnos que sacaron en el examen una nota por debajo de esta nota límite.
        </div>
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
