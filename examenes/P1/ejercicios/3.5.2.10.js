import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Sector circular: perímetro, ángulo en radianes y área",
    tipo: 1,
    puntos: 6,
    traza: "2023MAYAASL01-TZ2-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 6]</span>
      </div>

      <p><strong>${i}.</strong> La siguiente figura muestra un círculo con centro $\\text{O}$ y radio $4\\text{ cm}$.</p>

      <div class="figura-box">
        <div class="figura-nota">la figura no está dibujada a escala</div>
        <svg width="210" height="190" viewBox="0 0 210 190" xmlns="http://www.w3.org/2000/svg" aria-label="Círculo con sector sombreado OPQR">
          <!-- Centro O=(105,100), r=70. R=(175,100), P a 143° => (105 - 55.9, 100 - 42.1) = (49.1, 57.9) -->
          <path d="M 105,100 L 175,100 A 70,70 0 0 0 49.1,57.9 Z" fill="#b0b8c4" stroke="#111" stroke-width="1.3"/>
          <circle cx="105" cy="100" r="70" fill="none" stroke="#111" stroke-width="1.4"/>
          <!-- Arco ángulo theta -->
          <path d="M 127,100 A 22,22 0 0 0 87.4,86.8" fill="none" stroke="#111" stroke-width="1"/>
          <!-- Etiquetas -->
          <text x="95" y="114" font-family="Georgia, serif" font-size="13">O</text>
          <text x="108" y="92" font-family="Georgia, serif" font-size="13" font-style="italic">θ</text>
          <text x="138" y="114" font-family="Georgia, serif" font-size="13">4</text>
          <text x="180" y="104" font-family="Georgia, serif" font-size="13">R</text>
          <text x="36" y="56" font-family="Georgia, serif" font-size="13">P</text>
          <text x="128" y="25" font-family="Georgia, serif" font-size="13">Q</text>
        </svg>
      </div>

      <p>Los puntos $\\text{P}$, $\\text{Q}$ y $\\text{R}$ se encuentran sobre la circunferencia del círculo y $\\text{P}\\hat{\\text{O}}\\text{R} = \\theta$, donde $\\theta$ está medido en radianes.</p>
      <p>La longitud del arco $\\text{PQR}$ es $10\\text{ cm}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span><strong>Halle</strong> el perímetro del sector sombreado.</div>
        <div class="puntos">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span><strong>Halle</strong> $\\theta$.</div>
        <div class="puntos">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span><strong>Halle</strong> el área del sector sombreado.</div>
        <div class="puntos">[2]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="9" color="gray" alto="28"></tlacuache-renglon>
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
