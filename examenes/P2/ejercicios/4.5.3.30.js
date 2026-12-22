import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución binomial, normal e independencia en envases",
    tipo: 1,
    puntos: 16,
    traza: "2011NOVMSL02-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una empresa produce una gran cantidad de envases de agua. Cada envase tiene dos partes: una botella y una tapa. Las botellas y las tapas se prueban para comprobar que no son defectuosas.</p>
      <p>Una tapa tiene una probabilidad de $0.012$ de ser defectuosa. Se selecciona al azar una muestra de $10$ tapas para su inspección.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la probabilidad de que exactamente una tapa de la muestra sea defectuosa.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) La muestra de tapas pasa la inspección si a lo sumo una tapa es defectuosa. <strong>Halle</strong> la probabilidad de que la muestra pase la inspección.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Las alturas de las botellas siguen una distribución normal con una media de $22\\text{ cm}$ y una desviación típica de $0.3\\text{ cm}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c)
          <div class="subapartado">(i) <strong>Copie y complete</strong> el siguiente diagrama, sombreando la región que representa donde las alturas son menores que $22.63\\text{ cm}$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="340" height="120" viewBox="0 0 340 120" xmlns="http://www.w3.org/2000/svg">
          <line x1="20" y1="105" x2="320" y2="105" stroke="#111" stroke-width="1.2"/>
          <path d="M 30 104 C 85 103, 125 20, 170 20 C 215 20, 255 103, 310 104" fill="none" stroke="#111" stroke-width="1.6"/>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <div class="subapartado">(ii) <strong>Halle</strong> la probabilidad de que la altura de una botella sea menor que $22.63\\text{ cm}$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d)
          <div class="subapartado">(i) Una botella se acepta si su altura está comprendida entre $21.37\\text{ cm}$ y $22.63\\text{ cm}$. <strong>Halle</strong> la probabilidad de que una botella seleccionada al azar sea aceptada.</div>
          <div class="subapartado">(ii) Una muestra de $10$ botellas pasa la inspección si todas las botellas de la muestra son aceptadas. <strong>Halle</strong> la probabilidad de que la muestra pase la inspección.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) Las botellas y las tapas se fabrican por separado. Se seleccionan al azar una muestra de $10$ botellas y una muestra de $10$ tapas para probarlas. <strong>Halle</strong> la probabilidad de que ambas muestras pasen la inspección.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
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
