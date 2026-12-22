import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Rumbos de barcos con teoremas del coseno y del seno",
    tipo: 1,
    puntos: 7,
    traza: "2008NOVMSL02-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un barco parte del puerto $\\text{A}$ con rumbo $030^\\circ$. Navega una distancia de $25\\text{ km}$ hasta alcanzar el punto $\\text{B}$. Allí, el barco cambia la dirección de navegación, tomando un rumbo de $100^\\circ$. Navega una distancia de $40\\text{ km}$ hasta alcanzar el punto $\\text{C}$. Esta información se muestra en el siguiente diagrama.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">el diagrama no está a escala</div>
        <svg width="420" height="210" viewBox="0 0 420 210" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
          <!-- Flecha Norte -->
          <line x1="45" y1="65" x2="45" y2="20" stroke="#111" stroke-width="1.4"/>
          <polygon points="45,14 41,24 49,24" fill="#111"/>
          <text x="45" y="12" text-anchor="middle" font-weight="bold">N</text>

          <!-- Línea Norte en A -->
          <line x1="85" y1="185" x2="85" y2="115" stroke="#111" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="60" y1="168" x2="110" y2="168" stroke="#111" stroke-width="1"/>
          <text x="72" y="182">A</text>

          <!-- Segmento AB -->
          <line x1="85" y1="168" x2="155" y2="55" stroke="#111" stroke-width="1.6"/>
          <text x="86" y="108">25 km</text>
          <!-- Arco 30° en A -->
          <path d="M 85 138 A 30 30 0 0 1 101 142" fill="none" stroke="#111" stroke-width="1"/>
          <text x="90" y="135" font-size="11">30°</text>

          <!-- Línea Norte en B -->
          <line x1="155" y1="80" x2="155" y2="25" stroke="#111" stroke-width="1"/>
          <line x1="135" y1="55" x2="175" y2="55" stroke="#111" stroke-width="1"/>
          <text x="142" y="50">B</text>

          <!-- Segmento BC -->
          <line x1="155" y1="55" x2="365" y2="92" stroke="#111" stroke-width="1.6"/>
          <polygon points="368,92.5 357,87 359,95" fill="#111"/>
          <text x="255" y="68">40 km</text>
          <text x="374" y="96">C</text>

          <!-- Arco 100° en B -->
          <path d="M 155 32 A 23 23 0 0 1 178 59" fill="none" stroke="#111" stroke-width="1"/>
          <text x="160" y="50" font-size="11">100°</text>
        </svg>
      </div>
      <p>Un segundo barco sale del puerto $\\text{A}$ y navega en dirección al punto $\\text{C}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la distancia que recorrerá el segundo barco.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el rumbo del recorrido que realiza el segundo barco.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="26"></tlacuache-renglon>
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
