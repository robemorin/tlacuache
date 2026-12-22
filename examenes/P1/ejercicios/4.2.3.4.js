import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.3. Medidas de tendencia central (media, mediana, moda)",
    titulo: "Mediana, rango y media para hallar alturas de girasoles",
    tipo: 1,
    puntos: 6,
    traza: "2020NOVStudiesSL01-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Anne-Marie ha plantado cuatro girasoles por orden de altura, del más bajo al más alto.</p>
      <div class="diagrama-centro">
        <svg width="420" height="120" viewBox="0 0 420 120">
          <g stroke="#111" stroke-width="1.5" fill="none" font-family="Arial, Helvetica, sans-serif" font-size="11" text-anchor="middle">
            <!-- Girasol A -->
            <line x1="60" y1="95" x2="60" y2="55"/>
            <circle cx="60" cy="45" r="10" fill="#cbd5e1"/>
            <text x="60" y="112" stroke="none" fill="#111">Girasol A</text>
            <!-- Girasol B -->
            <line x1="150" y1="95" x2="150" y2="45"/>
            <circle cx="150" cy="35" r="11" fill="#cbd5e1"/>
            <text x="150" y="112" stroke="none" fill="#111">Girasol B</text>
            <!-- Girasol C -->
            <line x1="250" y1="95" x2="250" y2="35"/>
            <circle cx="250" cy="25" r="12" fill="#cbd5e1"/>
            <text x="250" y="112" stroke="none" fill="#111">Girasol C</text>
            <!-- Girasol D -->
            <line x1="350" y1="95" x2="350" y2="25"/>
            <circle cx="350" cy="15" r="13" fill="#cbd5e1"/>
            <text x="350" y="112" stroke="none" fill="#111">Girasol D</text>
          </g>
        </svg>
      </div>
      <p style="text-align: right; font-size: 0.85rem; margin-top: -8px;"><em>la figura no está dibujada a escala</em></p>
      <p>El girasol C mide $32\\text{ cm}$ de alto. La mediana de las alturas de los girasoles es $24\\text{ cm}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la altura del girasol B.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>El rango de las alturas es $50\\text{ cm}$. La altura del girasol A es $p\\text{ cm}$ y la altura del girasol D es $q\\text{ cm}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Utilizando esta información, <strong>escriba</strong> una ecuación que relacione $p$ y $q$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <p>La media de las alturas de los girasoles es $27\\text{ cm}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> una segunda ecuación que relacione $p$ y $q$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d) Utilizando las respuestas obtenidas en los apartados (b) y (c), <strong>halle</strong> la altura de:
          <div class="subapartado">(i) El girasol A</div>
          <div class="subapartado">(ii) El girasol D</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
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
