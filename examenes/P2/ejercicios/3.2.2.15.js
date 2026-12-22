import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.2. Regla del seno",
    titulo: "Regla del seno y área en triángulo PQR",
    tipo: 1,
    puntos: 6,
    traza: "2012MAYMSL02-TZ2-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">
        <h3>SECCIÓN A</h3>
        <p><strong>${i}.</strong> Conteste todas las preguntas en los espacios provistos. Si es necesario, puede continuar el desarrollo debajo de las líneas.</p>
      </div>
      <p>El siguiente diagrama muestra el triángulo $\\Delta PQR$, donde $RQ = 9\\text{ cm}$, $\\widehat{PRQ} = 70^\\circ$ y $\\widehat{PQR} = 45^\\circ$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">diagrama no dibujado a escala</div>
        <svg width="300" height="150" viewBox="0 0 300 150" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="14">
          <!-- Triángulo PQR: R(60,120), Q(250,120), P(100,25) -->
          <polygon points="60,120 250,120 100,25" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Arco ángulo R (70°) -->
          <path d="M 88 120 A 28 28 0 0 0 71 94" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Arco ángulo Q (45°) -->
          <path d="M 222 120 A 28 28 0 0 1 226 105" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Etiquetas vértices -->
          <text x="95" y="18">P</text>
          <text x="44" y="126">R</text>
          <text x="256" y="126">Q</text>
          <!-- Etiquetas ángulos y lado -->
          <text x="72" y="114" font-size="12">70°</text>
          <text x="200" y="114" font-size="12">45°</text>
          <text x="150" y="138">9</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $\\widehat{RPQ}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> $PR$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el área del $\\Delta PQR$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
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
