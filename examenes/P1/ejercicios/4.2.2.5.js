import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.2. Histogramas y diagramas de caja y bigotes",
    titulo: "Comparación de diagramas de caja y bigotes (azúcar en comida)",
    tipo: 1,
    puntos: 6,
    traza: "2019MAYStudiesSL01-TZ2-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una inspectora de salud analizó la cantidad de azúcar en $500$ <strong>bocadillos</strong> diferentes preparados en varias cafeterías escolares. Los datos recopilados se muestran en el siguiente diagrama de caja y bigotes.</p>
      <div class="diagrama-centro">
        <svg width="480" height="90" viewBox="0 0 480 90" xmlns="http://www.w3.org/2000/svg">
          <!-- Scale: x = 40 + (val - 11) * 42 -->
          <!-- 11.5 -> 61, 12 -> 82, 13 -> 124, 18 -> 334, 20 -> 418 -->
          <line x1="61" y1="30" x2="82" y2="30" stroke="#111" stroke-width="1.5"/>
          <line x1="61" y1="12" x2="61" y2="48" stroke="#111" stroke-width="1.5"/>
          <rect x="82" y="12" width="252" height="36" fill="none" stroke="#111" stroke-width="1.5"/>
          <line x1="124" y1="12" x2="124" y2="48" stroke="#111" stroke-width="1.5"/>
          <line x1="334" y1="30" x2="418" y2="30" stroke="#111" stroke-width="1.5"/>
          <line x1="418" y1="12" x2="418" y2="48" stroke="#111" stroke-width="1.5"/>
          <text x="61" y="64" text-anchor="middle" font-family="Georgia, serif" font-size="12">11.5</text>
          <text x="86" y="64" text-anchor="middle" font-family="Georgia, serif" font-size="12">12</text>
          <text x="124" y="64" text-anchor="middle" font-family="Georgia, serif" font-size="12">13</text>
          <text x="334" y="64" text-anchor="middle" font-family="Georgia, serif" font-size="12">18</text>
          <text x="418" y="64" text-anchor="middle" font-family="Georgia, serif" font-size="12">20</text>
          <text x="240" y="84" text-anchor="middle" font-family="Arial, sans-serif" font-size="12">Cantidad de azúcar por bocadillo en gramos</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Indique</strong> qué representa $13$ en el diagrama dado.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) (i) <strong>Escriba</strong> el rango intercuartil para estos datos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Escriba</strong> el número aproximado de bocadillos cuya cantidad de azúcar está entre $18$ y $20$ gramos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>La inspectora de salud visita dos cafeterías escolares. Inspecciona el mismo número de <strong>comidas</strong> en cada cafetería. Los datos se muestran en los siguientes diagramas de caja y bigotes.</p>
      <div class="diagrama-centro">
        <svg width="520" height="190" viewBox="0 0 520 190" xmlns="http://www.w3.org/2000/svg">
          <!-- Scale: x = 140 + val * 14 -->
          <!-- Cafeteria 1: 2->168, 8->252, 10->280, 20->420, 25->490 -->
          <text x="10" y="34" font-family="Arial, sans-serif" font-size="12">Cafetería escolar 1</text>
          <line x1="168" y1="30" x2="252" y2="30" stroke="#111" stroke-width="1.5"/>
          <line x1="168" y1="12" x2="168" y2="48" stroke="#111" stroke-width="1.5"/>
          <rect x="252" y="12" width="168" height="36" fill="none" stroke="#111" stroke-width="1.5"/>
          <line x1="280" y1="12" x2="280" y2="48" stroke="#111" stroke-width="1.5"/>
          <line x1="420" y1="30" x2="490" y2="30" stroke="#111" stroke-width="1.5"/>
          <line x1="490" y1="12" x2="490" y2="48" stroke="#111" stroke-width="1.5"/>
          <text x="168" y="64" text-anchor="middle" font-family="Georgia, serif" font-size="12">2</text>
          <text x="252" y="64" text-anchor="middle" font-family="Georgia, serif" font-size="12">8</text>
          <text x="280" y="64" text-anchor="middle" font-family="Georgia, serif" font-size="12">10</text>
          <text x="420" y="64" text-anchor="middle" font-family="Georgia, serif" font-size="12">20</text>
          <text x="490" y="64" text-anchor="middle" font-family="Georgia, serif" font-size="12">25</text>
          <text x="330" y="82" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5">Cantidad de azúcar por comida en gramos</text>

          <!-- Cafeteria 2: 6->224, 10->280, 15->350, 17->378, 22->448 -->
          <text x="10" y="132" font-family="Arial, sans-serif" font-size="12">Cafetería escolar 2</text>
          <line x1="224" y1="128" x2="280" y2="128" stroke="#111" stroke-width="1.5"/>
          <line x1="224" y1="110" x2="224" y2="146" stroke="#111" stroke-width="1.5"/>
          <rect x="280" y="110" width="98" height="36" fill="none" stroke="#111" stroke-width="1.5"/>
          <line x1="350" y1="110" x2="350" y2="146" stroke="#111" stroke-width="1.5"/>
          <line x1="378" y1="128" x2="448" y2="128" stroke="#111" stroke-width="1.5"/>
          <line x1="448" y1="110" x2="448" y2="146" stroke="#111" stroke-width="1.5"/>
          <text x="224" y="162" text-anchor="middle" font-family="Georgia, serif" font-size="12">6</text>
          <text x="280" y="162" text-anchor="middle" font-family="Georgia, serif" font-size="12">10</text>
          <text x="350" y="162" text-anchor="middle" font-family="Georgia, serif" font-size="12">15</text>
          <text x="378" y="162" text-anchor="middle" font-family="Georgia, serif" font-size="12">17</text>
          <text x="448" y="162" text-anchor="middle" font-family="Georgia, serif" font-size="12">22</text>
          <text x="330" y="180" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5">Cantidad de azúcar por comida en gramos</text>
        </svg>
      </div>
      <p>Las comidas preparadas en las cafeterías escolares deben tener menos de $10$ gramos de azúcar.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Indique</strong>, dando una razón, qué cafetería escolar tiene más comidas que <strong>no</strong> cumplen el requisito.</div>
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
