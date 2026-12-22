import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Trigonometría en triángulo rectángulo y área de sector",
    tipo: 1,
    puntos: 7,
    traza: "2019MAYMSL02-TZ2-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 7]</span>
      </div>

      <p><strong>${i}.</strong> $\\text{OAB}$ es un sector de un círculo con centro $\\text{O}$ y radio $r$, como se muestra en el siguiente diagrama.</p>
      <div class="nota-escala">el diagrama no está dibujado a escala</div>

      <div class="diagrama-box">
        <svg width="320" height="195" viewBox="0 0 320 195" aria-label="Sector circular OAB con triángulo rectángulo OBC">
          <!-- O(60,165), radio R=180, A(240,165), theta=48 deg -> B(60+180*cos48, 165-180*sin48) = (180.4, 31.2), C(180.4, 165) -->
          <line x1="60" y1="165" x2="240" y2="165" stroke="#111" stroke-width="1.6"/>
          <line x1="60" y1="165" x2="180.4" y2="31.2" stroke="#111" stroke-width="1.6"/>
          <path d="M 180.4,31.2 A 180,180 0 0 1 240,165" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Segmento perpendicular BC -->
          <line x1="180.4" y1="31.2" x2="180.4" y2="165" stroke="#111" stroke-width="1.5"/>
          <!-- Símbolo ángulo recto en C -->
          <polyline points="168.4,165 168.4,153 180.4,153" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Arco ángulo theta -->
          <path d="M 96,165 A 36,36 0 0 0 84,138" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="82" y="158" font-family="Georgia, serif" font-style="italic" font-size="14" fill="#111">&#952;</text>
          <!-- Etiquetas -->
          <text x="48" y="176" font-family="Georgia, serif" font-size="14" fill="#111">O</text>
          <text x="180.4" y="183" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#111">C</text>
          <text x="245" y="176" font-family="Georgia, serif" font-size="14" fill="#111">A</text>
          <text x="180.4" y="23" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#111">B</text>
          <text x="110" y="92" font-family="Georgia, serif" font-style="italic" font-size="14" fill="#111">r</text>
        </svg>
      </div>

      <p>El ángulo $\\widehat{\\text{AOB}}$ es $\\theta$ radianes, donde $0 < \\theta < \\dfrac{\\pi}{2}$. El punto $\\text{C}$ pertenece a $\\text{OA}$ y $\\text{OA}$ es perpendicular a $\\text{BC}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span> <strong>Muestre que</strong> $\\text{OC} = r\\cos\\theta$.</div>
        <span class="puntos">[1]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span> <strong>Halle</strong> el área del triángulo $\\text{OBC}$ en términos de $r$ y $\\theta$.</div>
        <span class="puntos">[2]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(c)</span> Sabiendo que el área del triángulo $\\text{OBC}$ es $\\dfrac{3}{5}$ del área del sector $\\text{OAB}$, <strong>halle</strong> $\\theta$.</div>
        <span class="puntos">[4]</span>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="9" color="gray" alto="27"></tlacuache-renglon>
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
