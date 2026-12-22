import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.1. Interés compuesto",
    titulo: "Área cuadrática máxima e interés compuesto en inversión",
    tipo: 1,
    puntos: 14,
    traza: "2017MAYStudiesSL02-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Violeta tiene previsto cultivar flores en un terreno rectangular. Coloca una valla para marcar el perímetro del terreno y, para ello, utiliza $200$ metros de valla. El terreno mide $x$ metros de largo.
      </p>

      <div class="diagrama-centro">
        <svg width="260" height="200" viewBox="0 0 260 200" xmlns="http://www.w3.org/2000/svg" aria-label="Terreno rectangular de largo x">
          <!-- Flecha de cota x -->
          <line x1="60" y1="18" x2="60" y2="182" stroke="#111" stroke-width="1.2"/>
          <polyline points="55,26 60,18 65,26" fill="none" stroke="#111" stroke-width="1.2"/>
          <polyline points="55,174 60,182 65,174" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="45" y="105" font-family="Georgia, serif" font-style="italic" font-size="14">x</text>

          <!-- Rectángulo del terreno -->
          <rect x="85" y="18" width="125" height="164" fill="none" stroke="#111" stroke-width="4"/>
          <text x="147" y="105" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">Terreno</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Muestre que</strong> la anchura del terreno, en metros, viene dada por $100 - x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Escriba</strong> el área del terreno en función de $x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>Violeta coloca la valla de modo tal que se maximice el área del terreno.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; <strong>Halle</strong> el valor de $x$ que maximiza el área del terreno.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Por la venta de las flores, Violeta gana $2$ leva búlgaros (BGN) por cada metro cuadrado de terreno.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) &nbsp; <strong>Muestre que</strong> Violeta gana $5000\\text{ BGN}$ de la venta de las flores que ha cultivado en ese terreno.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Violeta quiere invertir sus $5000\\text{ BGN}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) &nbsp; Un banco le ofrece un tipo de interés nominal anual del $4\\%$, compuesto <strong>semestralmente</strong>.</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) &nbsp; <strong>Halle</strong> la cantidad de dinero que tendría Violeta al cabo de $6$ años. Dé la respuesta redondeando a dos lugares decimales.</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp; <strong>Halle</strong> cuánto tiempo tendría que pasar para que los intereses recibidos fueran $2000\\text{ BGN}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>

      <p>Hay otro banco que le ofrece un tipo de interés del $r\\%$ compuesto <strong>anualmente</strong>, lo que le permitiría duplicar su dinero en $12$ años.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) &nbsp; <strong>Halle</strong> el menor valor posible de $r$.</div>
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
