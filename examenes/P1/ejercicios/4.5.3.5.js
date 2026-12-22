import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal directa e inversa (precio de tomates)",
    tipo: 1,
    puntos: 6,
    traza: "2019MAYStudiesSL01-TZ2-14"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Se observa que el precio por kilogramo de tomates, en euros, vendido en varios mercados de una ciudad sigue una distribución normal con media $3.22$ y desviación estándar $0.84$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) (i) En el siguiente diagrama, <strong>sombree</strong> la región que representa la probabilidad de que el precio de un kilogramo de tomates, elegido al azar, sea mayor que $3.22$ euros.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="diagrama-centro">
        <svg width="340" height="120" viewBox="0 0 340 120" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="4" width="332" height="112" fill="none" stroke="#94a3b8" stroke-width="1"/>
          <line x1="45" y1="100" x2="295" y2="100" stroke="#111" stroke-width="1.4"/>
          <path d="M 48 99 C 95 98, 125 22, 170 22 C 215 22, 245 98, 292 99" fill="none" stroke="#111" stroke-width="1.6"/>
        </svg>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Halle</strong> el precio que está dos desviaciones estándar por encima del precio medio.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la probabilidad de que el precio de un kilogramo de tomates, elegido al azar, esté entre $2.00$ y $3.00$ euros.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Para fomentar precios razonables, la ciudad ofrece un permiso gratuito a los vendedores cuyo precio por kilogramo de tomates se encuentra en el $20\\%$ más bajo.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el precio más alto que un vendedor puede cobrar y aun así recibir un permiso gratuito.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
        <tlacuache-renglon n="5" color="gray" alto="26"></tlacuache-renglon>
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
