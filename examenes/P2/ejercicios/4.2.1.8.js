import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.1. Frecuencias simples y acumuladas",
    titulo: "Frecuencia acumulada: mediana, RIC y tabla",
    tipo: 1,
    puntos: 6,
    traza: "2008NOVMSL02-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama es una curva de frecuencias acumuladas para el tiempo $t$, en minutos, que tardan 80 alumnos en acabar una tarea.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="380" height="280" x-min="0" x-max="60" y-min="0" y-max="80" x-step="10" y-step="10" x-label="tiempo (t)" y-label="frecuencia acumulada" grid="major">
          <tlacuache-poli_fa x="0,10,20,30,40,50,60" y="0,5,16,36,60,74,80" color="black" lineWidth="1.8"></tlacuache-poli_fa>
        </tlacuache-ejes>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la mediana.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el rango intercuartil.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Complete</strong> la siguiente tabla de frecuencias.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <table class="ib-table">
        <thead>
          <tr>
            <th>Tiempo (minutos)</th>
            <th>Número de alumnos</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>$0 \\le t < 10$</td><td>5</td></tr>
          <tr><td>$10 \\le t < 20$</td><td></td></tr>
          <tr><td>$20 \\le t < 30$</td><td>20</td></tr>
          <tr><td>$30 \\le t < 40$</td><td>24</td></tr>
          <tr><td>$40 \\le t < 50$</td><td></td></tr>
          <tr><td>$50 \\le t < 60$</td><td>6</td></tr>
        </tbody>
      </table>
      <div class="respuesta-box respuesta-pagina-aparte">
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
