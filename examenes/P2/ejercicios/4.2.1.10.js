import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.1. Frecuencias simples y acumuladas",
    titulo: "Tabla de frecuencias acumuladas, media y desviación típica",
    tipo: 1,
    puntos: 7,
    traza: "2010MAYMSL02-TZ2-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">
        <h3>SECCIÓN A</h3>
        <p><strong>${i}.</strong> Conteste todas las preguntas en los espacios provistos. De ser necesario, se puede continuar desarrollando la respuesta en el espacio que queda debajo de las líneas.</p>
      </div>
      <p>En la siguiente tabla se muestran las calificaciones obtenidas por $120$ alumnos en un examen.</p>
      <table class="ib-table">
        <thead>
          <tr>
            <th>Calificación</th>
            <th>Número de alumnos</th>
            <th>Frecuencia acumulada</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>$1$</td><td>$9$</td><td>$9$</td></tr>
          <tr><td>$2$</td><td>$25$</td><td>$34$</td></tr>
          <tr><td>$3$</td><td>$35$</td><td>$p$</td></tr>
          <tr><td>$4$</td><td>$q$</td><td>$109$</td></tr>
          <tr><td>$5$</td><td>$11$</td><td>$120$</td></tr>
        </tbody>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Halle</strong> el valor de
          <div class="subapartado">(i) $p$;</div>
          <div class="subapartado">(ii) $q$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la media de las calificaciones.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> el valor de la desviación típica.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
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
