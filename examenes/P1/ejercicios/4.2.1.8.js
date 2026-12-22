import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.1. Frecuencias simples y acumuladas",
    titulo: "Tabla y curva de frecuencias acumuladas (horas de trabajo)",
    tipo: 1,
    puntos: 6,
    traza: "2019MAYStudiesSL01-TZ2-12"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Se encuestó a estudiantes universitarios y se les preguntó cuántas horas, $h$, trabajaban cada mes. Los resultados se muestran en la siguiente tabla.</p>
      <table class="ib-table">
        <tr>
          <th>Horas al mes, $h$</th>
          <th>Frecuencia</th>
          <th>Frecuencia acumulada</th>
        </tr>
        <tr><td>$0 < h \\le 10$</td><td>$3$</td><td>$3$</td></tr>
        <tr><td>$10 < h \\le 20$</td><td>$7$</td><td>$10$</td></tr>
        <tr><td>$20 < h \\le 30$</td><td>$10$</td><td>$20$</td></tr>
        <tr><td>$30 < h \\le 40$</td><td>$14$</td><td>$34$</td></tr>
        <tr><td>$40 < h \\le 50$</td><td>$p$</td><td>$44$</td></tr>
        <tr><td>$50 < h \\le 60$</td><td>$6$</td><td>$50$</td></tr>
        <tr><td>$60 < h \\le 70$</td><td>$4$</td><td>$54$</td></tr>
        <tr><td>$70 < h \\le 80$</td><td>$2$</td><td>$q$</td></tr>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Utilice</strong> la tabla para <strong>hallar</strong> los siguientes valores: (i) $p$, &nbsp; (ii) $q$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Los primeros cinco intervalos de clase indicados en la tabla se han utilizado para dibujar parte de una curva de frecuencia acumulada, tal como se muestra.</p>
      <div class="diagrama-centro">
        <tlacuache-ejes width="440" height="250" x-min="0" x-max="80" y-min="0" y-max="60"
            x-step="10" y-step="10" x-label="h, horas al mes" y-label="Frecuencia acumulada" grid="major">
          <tlacuache-poli_fa x="0,10,20,30,40,50" y="0,3,10,20,34,44" color="black" lineWidth="1.8"></tlacuache-poli_fa>
        </tlacuache-ejes>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) En la misma cuadrícula, <strong>complete</strong> la curva de frecuencia acumulada para estos datos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Utilice</strong> la curva de frecuencia acumulada para <strong>hallar</strong> una estimación del número de estudiantes que trabajaron a lo sumo $35$ horas al mes.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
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
