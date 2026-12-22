import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.1. Frecuencias simples y acumuladas",
    titulo: "Tabla de frecuencia acumulada, mediana y media",
    tipo: 1,
    puntos: 7,
    traza: "2008MAYMSL02-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En un colegio con $125$ alumnas, se realiza una prueba a cada estudiante para ver cuántos abdominales puede hacer en un minuto. Los resultados se muestran en la siguiente tabla.</p>
      <table class="ib-table">
        <thead>
          <tr>
            <th>Número de abdominales</th>
            <th>Número de alumnas</th>
            <th>Número acumulado de alumnas</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>$15$</td><td>$11$</td><td>$11$</td></tr>
          <tr><td>$16$</td><td>$21$</td><td>$32$</td></tr>
          <tr><td>$17$</td><td>$33$</td><td>$p$</td></tr>
          <tr><td>$18$</td><td>$q$</td><td>$99$</td></tr>
          <tr><td>$19$</td><td>$18$</td><td>$117$</td></tr>
          <tr><td>$20$</td><td>$8$</td><td>$125$</td></tr>
        </tbody>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a)
          <div class="subapartado">(i) <strong>Escriba</strong> el valor de $p$.</div>
          <div class="subapartado">(ii) <strong>Halle</strong> el valor de $q$.</div>
        </div>
        <span class="puntaje">[3]</span>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la mediana del número de abdominales.</div>
        <span class="puntaje">[2]</span>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la media del número de abdominales.</div>
        <span class="puntaje">[2]</span>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="26"></tlacuache-renglon>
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
