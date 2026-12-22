import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal, probabilidad e inversa en pesos",
    tipo: 1,
    puntos: 13,
    traza: "2008MAYMSL02-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una caja contiene un gran número de galletas. Los pesos de las galletas siguen una distribución normal con media $7\\text{ g}$ y desviación típica $0.5\\text{ g}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) Se elige una galleta al azar de la caja. <strong>Halle</strong> la probabilidad de que esta galleta:
          <div class="subapartado">(i) pese menos de $8\\text{ g}$;</div>
          <div class="subapartado">(ii) pese entre $6\\text{ g}$ y $8\\text{ g}$.</div>
        </div>
        <span class="puntaje">[4]</span>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) El cinco por ciento de las galletas de la caja pesa menos de $d$ gramos.
          <div class="subapartado">(i) <strong>Copie y complete</strong> el siguiente diagrama de distribución normal para representar esta información, indicando $d$ y sombreando la región apropiada.</div>
        </div>
        <span class="puntaje"></span>
      </div>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="320" height="105" viewBox="0 0 320 105" xmlns="http://www.w3.org/2000/svg">
          <line x1="25" y1="92" x2="295" y2="92" stroke="#111" stroke-width="1.3"/>
          <path d="M 35,88 C 85,86 115,15 160,15 C 205,15 235,86 285,88" fill="none" stroke="#111" stroke-width="1.6"/>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <div class="subapartado">(ii) <strong>Halle</strong> el valor de $d$.</div>
        </div>
        <span class="puntaje">[5]</span>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) Los pesos de las galletas en otra caja siguen una distribución normal con media $\\mu$ y desviación típica $0.5\\text{ g}$. Se sabe que el $20\\%$ de las galletas de esta segunda caja pesa menos de $5\\text{ g}$.<br>
          <strong>Halle</strong> el valor de $\\mu$.
        </div>
        <span class="puntaje">[4]</span>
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
