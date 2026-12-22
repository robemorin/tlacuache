import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.1. Frecuencias simples y acumuladas",
    titulo: "Frecuencia acumulada y diagrama de caja y bigotes",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYStudiesSL01-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En un colegio, $160$ alumnos realizaron un examen de matemáticas. Sus puntuaciones, sobre un máximo de $90$ puntos, se resumen en el siguiente gráfico de frecuencias acumuladas.</p>
      <div class="diagrama-centro">
        <tlacuache-ejes width="460" height="360" x-min="0" x-max="90" y-min="0" y-max="160"
            x-step="10" y-step="20" x-label="Puntos" y-label="Frecuencia acumulada" grid="both">
          <tlacuache-poli_fa x="0,10,20,30,40,48,50,58,60,70,80,90" y="0,4,10,20,40,80,92,120,125,140,151,160" color="black" lineWidth="2"></tlacuache-poli_fa>
        </tlacuache-ejes>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la puntuación mediana.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <p>El primer cuartil de estas puntuaciones es $40$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el rango intercuartil.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <p>La puntuación más baja fue $6$ puntos y la puntuación más alta fue $90$ puntos.</p>
        <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
          <div class="apartado-texto" style="flex:1;">(c) <strong>Dibuje con precisión</strong> un diagrama de caja y bigotes en la cuadrícula siguiente para representar las puntuaciones del examen de los alumnos.</div>
          <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
        </div>
        <div class="diagrama-centro">
          <svg width="480" height="150" viewBox="0 0 480 150" xmlns="http://www.w3.org/2000/svg" style="font-family: Arial, Helvetica, sans-serif; font-size: 12px;">
            <!-- Cuadrícula de 0 a 100 (x: 40 a 440, paso 4px por unidad, 40px por decena) -->
            <rect x="40" y="15" width="400" height="90" fill="none" stroke="#94a3b8" stroke-width="1"/>
            <!-- Líneas verticales mayores cada 10 -->
            <g stroke="#cbd5e1" stroke-width="0.8">
              <line x1="80" y1="15" x2="80" y2="105"/><line x1="120" y1="15" x2="120" y2="105"/>
              <line x1="160" y1="15" x2="160" y2="105"/><line x1="200" y1="15" x2="200" y2="105"/>
              <line x1="240" y1="15" x2="240" y2="105"/><line x1="280" y1="15" x2="280" y2="105"/>
              <line x1="320" y1="15" x2="320" y2="105"/><line x1="360" y1="15" x2="360" y2="105"/>
              <line x1="400" y1="15" x2="400" y2="105"/>
            </g>
            <!-- Líneas horizontales -->
            <g stroke="#cbd5e1" stroke-width="0.8">
              <line x1="40" y1="30" x2="440" y2="30"/><line x1="40" y1="45" x2="440" y2="45"/>
              <line x1="40" y1="60" x2="440" y2="60"/><line x1="40" y1="75" x2="440" y2="75"/>
              <line x1="40" y1="90" x2="440" y2="90"/>
            </g>
            <!-- Eje X -->
            <line x1="40" y1="105" x2="440" y2="105" stroke="#111" stroke-width="1.5"/>
            <g text-anchor="middle">
              <text x="40" y="122">0</text><text x="80" y="122">10</text><text x="120" y="122">20</text>
              <text x="160" y="122">30</text><text x="200" y="122">40</text><text x="240" y="122">50</text>
              <text x="280" y="122">60</text><text x="320" y="122">70</text><text x="360" y="122">80</text>
              <text x="400" y="122">90</text><text x="440" y="122">100</text>
            </g>
            <text x="240" y="142" text-anchor="middle" font-weight="600">Puntos</text>
          </svg>
        </div>
        <div class="respuesta-label">Operaciones y respuestas (a) y (b):</div>
        <tlacuache-renglon n="6" color="gray" alto="28"></tlacuache-renglon>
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
