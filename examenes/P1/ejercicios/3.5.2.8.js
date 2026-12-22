import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Perímetro, ángulo y área de un sector circular",
    tipo: 1,
    puntos: 6,
    traza: "2007MAYMSL01-TZ2-11"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente figura muestra un sector circular de radio $r\\text{ cm}$, y ángulo subtendido igual a $\\theta$. El perímetro del sector es $20\\text{ cm}$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="200" height="150" viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-style="italic" font-size="14">
          <!-- Sector circular con centro en (45, 90), radio 110, ángulos -48° a +24° -->
          <path d="M 45 90 L 118.6 8.3 A 110 110 0 0 1 145.5 134.7 Z" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Arco del ángulo -->
          <path d="M 65.1 67.7 A 30 30 0 0 1 72.4 102.2" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Etiquetas -->
          <text x="64" y="92" text-anchor="middle">&#952;</text>
          <text x="74" y="42" text-anchor="middle">r</text>
          <text x="90" y="128" text-anchor="middle">r</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Compruebe</strong> que $\\theta = \\dfrac{20 - 2r}{r}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) El área del sector es igual a $25\\text{ cm}^2$. <strong>Halle</strong> el valor de $r$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
