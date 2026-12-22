import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Lectura de valores y gráfica de función inversa",
    tipo: 1,
    puntos: 6,
    traza: "2013MAYMSL01-TZ2-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La figura que aparece a continuación muestra la gráfica de una función $f$, para $-1 \\le x \\le 2$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="280" height="280" viewBox="0 0 280 280" xmlns="http://www.w3.org/2000/svg">
          <!-- Cuadrícula: origen en (140, 140), 1 unidad = 35 px -->
          <g stroke="#94a3b8" stroke-width="0.8" stroke-dasharray="2,2">
            <line x1="35" y1="18" x2="35" y2="262"/>
            <line x1="70" y1="18" x2="70" y2="262"/>
            <line x1="105" y1="18" x2="105" y2="262"/>
            <line x1="175" y1="18" x2="175" y2="262"/>
            <line x1="210" y1="18" x2="210" y2="262"/>
            <line x1="245" y1="18" x2="245" y2="262"/>
            <line x1="18" y1="35" x2="262" y2="35"/>
            <line x1="18" y1="70" x2="262" y2="70"/>
            <line x1="18" y1="105" x2="262" y2="105"/>
            <line x1="18" y1="175" x2="262" y2="175"/>
            <line x1="18" y1="210" x2="262" y2="210"/>
            <line x1="18" y1="245" x2="262" y2="245"/>
          </g>
          <!-- Ejes -->
          <line x1="15" y1="140" x2="268" y2="140" stroke="#111" stroke-width="1.3"/>
          <polyline points="262,136 269,140 262,144" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="140" y1="265" x2="140" y2="12" stroke="#111" stroke-width="1.3"/>
          <polyline points="136,18 140,11 144,18" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="271" y="144" font-family="Georgia, serif" font-style="italic" font-size="13">x</text>
          <text x="132" y="13" font-family="Georgia, serif" font-style="italic" font-size="13">y</text>
          <!-- Etiquetas -->
          <g font-family="Georgia, serif" font-size="11" fill="#111" text-anchor="middle">
            <text x="35" y="155">−3</text>
            <text x="70" y="155">−2</text>
            <text x="105" y="155">−1</text>
            <text x="132" y="153">0</text>
            <text x="175" y="155">1</text>
            <text x="210" y="155">2</text>
            <text x="245" y="155">3</text>
          </g>
          <g font-family="Georgia, serif" font-size="11" fill="#111" text-anchor="end">
            <text x="135" y="39">3</text>
            <text x="135" y="74">2</text>
            <text x="135" y="109">1</text>
            <text x="135" y="179">−1</text>
            <text x="135" y="214">−2</text>
            <text x="135" y="249">−3</text>
          </g>
          <!-- Gráfica de f: (-1,-2) -> (105,210), (1,0) -> (175,140), (2,3) -> (210,35) -->
          <polyline points="105,210 175,140 210,35" fill="none" stroke="#111" stroke-width="2"/>
          <text x="95" y="214" font-family="Georgia, serif" font-style="italic" font-size="13">f</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Escriba</strong> el valor de
          <div class="subapartado">(i) &nbsp; $f(2)$;</div>
          <div class="subapartado">(ii) &nbsp; $f^{-1}(-1)$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="5" color="#94a3b8" style="width:100%;"></tlacuache-renglon>
      </div>
      <div class="apartado" style="margin-top:14px;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Dibuje aproximadamente</strong> la gráfica de $f^{-1}$ en la cuadrícula que aparece a continuación.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="280" height="280" viewBox="0 0 280 280" xmlns="http://www.w3.org/2000/svg">
          <g stroke="#94a3b8" stroke-width="0.8" stroke-dasharray="2,2">
            <line x1="35" y1="18" x2="35" y2="262"/>
            <line x1="70" y1="18" x2="70" y2="262"/>
            <line x1="105" y1="18" x2="105" y2="262"/>
            <line x1="175" y1="18" x2="175" y2="262"/>
            <line x1="210" y1="18" x2="210" y2="262"/>
            <line x1="245" y1="18" x2="245" y2="262"/>
            <line x1="18" y1="35" x2="262" y2="35"/>
            <line x1="18" y1="70" x2="262" y2="70"/>
            <line x1="18" y1="105" x2="262" y2="105"/>
            <line x1="18" y1="175" x2="262" y2="175"/>
            <line x1="18" y1="210" x2="262" y2="210"/>
            <line x1="18" y1="245" x2="262" y2="245"/>
          </g>
          <line x1="15" y1="140" x2="268" y2="140" stroke="#111" stroke-width="1.3"/>
          <polyline points="262,136 269,140 262,144" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="140" y1="265" x2="140" y2="12" stroke="#111" stroke-width="1.3"/>
          <polyline points="136,18 140,11 144,18" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="271" y="144" font-family="Georgia, serif" font-style="italic" font-size="13">x</text>
          <text x="132" y="13" font-family="Georgia, serif" font-style="italic" font-size="13">y</text>
          <g font-family="Georgia, serif" font-size="11" fill="#111" text-anchor="middle">
            <text x="35" y="155">−3</text>
            <text x="70" y="155">−2</text>
            <text x="105" y="155">−1</text>
            <text x="132" y="153">0</text>
            <text x="175" y="155">1</text>
            <text x="210" y="155">2</text>
            <text x="245" y="155">3</text>
          </g>
          <g font-family="Georgia, serif" font-size="11" fill="#111" text-anchor="end">
            <text x="135" y="39">3</text>
            <text x="135" y="74">2</text>
            <text x="135" y="109">1</text>
            <text x="135" y="179">−1</text>
            <text x="135" y="214">−2</text>
            <text x="135" y="249">−3</text>
          </g>
          <polyline points="105,210 175,140 210,35" fill="none" stroke="#111" stroke-width="2"/>
          <text x="95" y="214" font-family="Georgia, serif" font-style="italic" font-size="13">f</text>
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
