import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.1. Longitud de arco",
    titulo: "Longitud de arco, perímetro y área de sector circular",
    tipo: 1,
    puntos: 6,
    traza: "2008MAYMSL02-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente figura muestra una circunferencia de centro $\\text{O}$ y radio $r$. La longitud del arco $\\text{ABC}$ es $3\\pi\\text{ cm}$ y $\\text{A}\\hat{\\text{O}}\\text{C} = \\dfrac{2\\pi}{9}$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <span class="nota-escala">la figura no está dibujada a escala</span>
        <svg width="260" height="210" viewBox="0 0 260 210" xmlns="http://www.w3.org/2000/svg">
          <!-- Circunferencia -->
          <circle cx="120" cy="108" r="82" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Centro O -->
          <circle cx="120" cy="108" r="2.2" fill="#111"/>
          <text x="108" y="123" font-family="Georgia, serif" font-size="13">O</text>
          <!-- Radios OA (60°) y OC (20°) -->
          <line x1="120" y1="108" x2="161" y2="37" stroke="#111" stroke-width="1.4"/>
          <line x1="120" y1="108" x2="197" y2="80" stroke="#111" stroke-width="1.4"/>
          <!-- Puntos A, B, C -->
          <circle cx="161" cy="37" r="2.4" fill="#111"/>
          <text x="163" y="31" font-family="Georgia, serif" font-size="13">A</text>
          <circle cx="183" cy="55" r="2.4" fill="#111"/>
          <text x="190" y="54" font-family="Georgia, serif" font-size="13">B</text>
          <circle cx="197" cy="80" r="2.4" fill="#111"/>
          <text x="204" y="83" font-family="Georgia, serif" font-size="13">C</text>
          <!-- Arco del ángulo -->
          <path d="M 136,80 A 32,32 0 0 1 150,97" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Etiqueta 2π/9 -->
          <text x="139" y="88" font-family="Georgia, serif" font-size="11">2π</text>
          <line x1="138" y1="91" x2="152" y2="91" stroke="#111" stroke-width="0.9"/>
          <text x="142" y="102" font-family="Georgia, serif" font-size="11">9</text>
          <!-- Etiquetas r -->
          <text x="131" y="68" font-family="Georgia, serif" font-style="italic" font-size="13">r</text>
          <text x="162" y="103" font-family="Georgia, serif" font-style="italic" font-size="13">r</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el valor de $r$.</div>
        <span class="puntaje">[2]</span>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el perímetro del sector circular $\\text{OABC}$.</div>
        <span class="puntaje">[2]</span>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el área del sector circular $\\text{OABC}$.</div>
        <span class="puntaje">[2]</span>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="11" color="gray" alto="26"></tlacuache-renglon>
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
