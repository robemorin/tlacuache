import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Probabilidades y percentiles en distribución normal",
    tipo: 1,
    puntos: 6,
    traza: "2007MAYMSL01-TZ2-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Los pesos de un grupo de niños siguen una distribución normal, siendo la media $22.5\\text{ kg}$ y la desviación típica igual a $2.2\\text{ kg}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la probabilidad de que un niño elegido al azar pese más de $25.8\\text{ kg}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Del total de niños del grupo, un $95\\%$ pesa menos de $k$ kilogramos. <strong>Halle</strong> el valor de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="8" color="gray" alto="26"></tlacuache-renglon>
      </div>
      <div class="apartado" style="margin-top: 14px;">
        <div class="apartado-texto" style="flex:1;">(c) El siguiente diagrama muestra una curva normal. Sobre el diagrama, <strong>sombree</strong> la región que representa la siguiente información: el $87\\%$ de los niños pesa menos de $25\\text{ kg}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="380" height="145" viewBox="0 0 380 145" xmlns="http://www.w3.org/2000/svg">
          <line x1="20" y1="125" x2="360" y2="125" stroke="#111" stroke-width="1.4"/>
          <path d="M 30 123 C 85 120, 115 90, 145 50 C 165 23, 178 15, 190 15 C 202 15, 215 23, 235 50 C 265 90, 295 120, 350 123"
                fill="none" stroke="#111" stroke-width="1.8"/>
        </svg>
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
