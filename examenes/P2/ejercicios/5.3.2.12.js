import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Área superficial, volumen y optimización de bolso ortoédrico",
    tipo: 1,
    puntos: 18,
    traza: "2018NOVStudiesSL02-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Haruka tiene un bolso ecológico que tiene forma de ortoedro de $12\\text{ cm}$ de ancho, $36\\text{ cm}$ de longitud y $9\\text{ cm}$ de altura. El bolso está hecho con cinco piezas de tela rectangulares y está abierto por la parte de arriba.
      </p>

      <div class="nota-escala">la figura no está dibujada a escala</div>
      <div class="diagrama-centro">
        <svg width="420" height="210" viewBox="0 0 420 210" xmlns="http://www.w3.org/2000/svg">
          <!-- Asas traseras y delanteras -->
          <path d="M 105,45 Q 175,2 245,45" fill="none" stroke="#111" stroke-width="1.2"/>
          <path d="M 185,78 Q 255,35 325,78" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Aristas ocultas -->
          <line x1="55" y1="145" x2="295" y2="145" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>
          <line x1="295" y1="45" x2="295" y2="145" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>
          <line x1="295" y1="145" x2="375" y2="178" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>
          <!-- Aristas visibles -->
          <polygon points="55,45 295,45 375,78 135,78" fill="none" stroke="#111" stroke-width="1.8"/>
          <polyline points="55,45 55,145 135,178 375,178 375,78" fill="none" stroke="#111" stroke-width="1.8"/>
          <line x1="135" y1="78" x2="135" y2="178" stroke="#111" stroke-width="1.8"/>
          <!-- Etiquetas -->
          <text x="78" y="176" font-family="Georgia, serif" font-size="14" fill="#111">12</text>
          <text x="250" y="198" font-family="Georgia, serif" font-size="14" fill="#111">36</text>
          <text x="384" y="132" font-family="Georgia, serif" font-size="14" fill="#111">9</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Calcule</strong> el área de tela, en $\\text{cm}^2$, que se necesita para hacer el bolso de Haruka.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) <strong>Calcule</strong> el volumen del bolso, en $\\text{cm}^3$.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>
        Nanako decide fabricar su propio bolso ecológico en forma de ortoedro de modo tal que se minimice el área de su superficie.
      </p>
      <p>
        El bolso de Nanako tiene una anchura de $x\\text{ cm}$, una longitud que es el triple de su anchura y una altura igual a $y\\text{ cm}$.
      </p>

      <div class="nota-escala">la figura no está dibujada a escala</div>
      <div class="diagrama-centro">
        <svg width="340" height="225" viewBox="0 0 340 225" xmlns="http://www.w3.org/2000/svg">
          <!-- Asas -->
          <path d="M 80,45 Q 145,2 210,45" fill="none" stroke="#111" stroke-width="1.2"/>
          <path d="M 140,85 Q 205,42 270,85" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Aristas ocultas -->
          <line x1="55" y1="158" x2="235" y2="158" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>
          <line x1="235" y1="45" x2="235" y2="158" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>
          <line x1="235" y1="158" x2="295" y2="198" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>
          <!-- Aristas visibles -->
          <polygon points="55,45 235,45 295,85 115,85" fill="none" stroke="#111" stroke-width="1.8"/>
          <polyline points="55,45 55,158 115,198 295,198 295,85" fill="none" stroke="#111" stroke-width="1.8"/>
          <line x1="115" y1="85" x2="115" y2="198" stroke="#111" stroke-width="1.8"/>
          <!-- Etiquetas -->
          <text x="72" y="192" font-family="Georgia, serif" font-style="italic" font-size="14" fill="#111">x</text>
          <text x="198" y="216" font-family="Georgia, serif" font-size="14" fill="#111">3<tspan font-style="italic">x</tspan></text>
          <text x="304" y="146" font-family="Georgia, serif" font-style="italic" font-size="14" fill="#111">y</text>
        </svg>
      </div>

      <p>El volumen del bolso de Nanako es igual a $3888\\text{ cm}^3$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) <strong>Utilice</strong> este valor para <strong>escribir</strong>, y <strong>simplificar</strong>, una ecuación en $x$ e $y$ para el volumen del bolso de Nanako.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d) <strong>Escriba</strong> y <strong>simplifique</strong> una expresión en $x$ e $y$ para el área de tela, $A$, que se ha utilizado para fabricar el bolso de Nanako.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (e) <strong>Utilice</strong> las respuestas obtenidas en los apartados (c) y (d) para <strong>mostrar que</strong>
          $$A = 3x^2 + \\frac{10368}{x}.$$
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (f) <strong>Halle</strong> $\\dfrac{\\mathrm{d}A}{\\mathrm{d}x}$.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (g) <strong>Utilice</strong> la respuesta obtenida en el apartado (f) para <strong>mostrar que</strong> la anchura del bolso de Nanako es igual a $12\\text{ cm}$.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>La tela que se utiliza para fabricar el bolso de Nanako cuesta 4 yenes japoneses (JPY) por $\\text{cm}^2$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (h) <strong>Halle</strong> el costo de la tela que se ha utilizado para fabricar el bolso de Nanako.
        </div>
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
