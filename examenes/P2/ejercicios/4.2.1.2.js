import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.1. Frecuencias simples y acumuladas",
    titulo: "Curva de frecuencias acumuladas, cuartiles y diagrama de caja",
    tipo: 1,
    puntos: 15,
    traza: "2018MAYStudiesSL02-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una empresa de transportes posee $30$ autobuses. Se va anotando la distancia que lleva recorrida cada autobús desde que lo compró la empresa. A continuación se muestra la curva de frecuencias acumuladas correspondiente a estos datos.</p>

      <div class="diagrama-centro">
        <tlacuache-ejes width="460" height="360" x-min="0" x-max="25000" y-min="0" y-max="30"
            x-step="5000" y-step="5" x-label="Distancia (km)" y-label="Frecuencia acumulada" grid="both">
          <tlacuache-poli_fa x="0,2500,5000,7500,10000,12000,13500,15000,15750,16000,17500,20000,22500,25000"
              y="0,1,2.5,4.5,7.5,11,15,20,22,22.5,25.5,28,29.5,30" color="black" lineWidth="2"></tlacuache-poli_fa>
        </tlacuache-ejes>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> cuántos autobuses han recorrido una distancia comprendida entre $15\\,000$ y $20\\,000$ kilómetros.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) <strong>Utilice</strong> la curva de frecuencias acumuladas para <strong>hallar</strong>
          <div class="subapartado">(i) la mediana de las distancias;</div>
          <div class="subapartado">(ii) el primer cuartil;</div>
          <div class="subapartado">(iii) el tercer cuartil.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>A partir de lo anterior, escriba</strong> el rango intercuartil.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Escriba</strong> el porcentaje de autobuses que han recorrido una distancia mayor que el tercer cuartil.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Halle</strong> cuántos autobuses han recorrido una distancia menor o igual a $12\\,000\\text{ km}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>Se sabe que hay $8$ autobuses que han recorrido más de $m$ kilómetros.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Halle</strong> el valor de $m$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>La menor distancia recorrida por uno de estos autobuses fue de $2500\\text{ km}$.<br>
      La mayor distancia recorrida por uno de estos autobuses fue de $23\\,000\\text{ km}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) <strong>En un papel milimetrado, dibuje con precisión</strong> un diagrama de caja y bigotes que represente estos datos. Utilice la siguiente escala: cada $2\\text{ cm}$ han de representar $5000\\text{ km}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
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
