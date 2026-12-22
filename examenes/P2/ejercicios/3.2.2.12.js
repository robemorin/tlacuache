import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.2. Regla del seno",
    titulo: "Regla del seno y área de un triángulo",
    tipo: 1,
    puntos: 6,
    traza: "2008MAYMSL02-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente figura muestra el triángulo $\\text{PQR}$. La longitud de $[\\text{PQ}]$ es $7\\text{ cm}$, la longitud de $[\\text{PR}]$ es $10\\text{ cm}$ y $\\text{P}\\hat{\\text{Q}}\\text{R} = 75^\\circ$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <span class="nota-escala">la figura no está dibujada a escala</span>
        <svg width="340" height="170" viewBox="0 0 340 170" xmlns="http://www.w3.org/2000/svg">
          <!-- Triángulo PQR -->
          <polygon points="55,140 120,30 290,140" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Arco del ángulo Q -->
          <path d="M 106,54 A 28,28 0 0 0 143,45" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Etiquetas de vértices -->
          <text x="40" y="148" font-family="Georgia, serif" font-size="14">P</text>
          <text x="115" y="22" font-family="Georgia, serif" font-size="14">Q</text>
          <text x="296" y="148" font-family="Georgia, serif" font-size="14">R</text>
          <!-- Etiquetas de medidas -->
          <text x="112" y="50" font-family="Georgia, serif" font-size="12">75°</text>
          <text x="52" y="82" font-family="Georgia, serif" font-size="13">7 cm</text>
          <text x="155" y="158" font-family="Georgia, serif" font-size="13">10 cm</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $\\text{P}\\hat{\\text{R}}\\text{Q}$.</div>
        <span class="puntaje">[3]</span>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el área del triángulo $\\text{PQR}$.</div>
        <span class="puntaje">[3]</span>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="12" color="gray" alto="26"></tlacuache-renglon>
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
