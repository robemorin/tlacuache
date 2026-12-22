import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Área de segmento circular y triángulo en semicírculo",
    tipo: 1,
    puntos: 6,
    traza: "2021NOVAASL02-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 6]</span>
      </div>

      <p><strong>${i}.</strong> 
        La siguiente figura muestra un semicírculo de centro $\\text{O}$ y radio $r$. Los puntos $\\text{P}$, $\\text{Q}$ y $\\text{R}$ pertenecen a la circunferencia del círculo, de modo tal que $\\text{PQ} = 2r$ y $\\mathrm{R\\hat{O}Q} = \\theta$, donde $0 < \\theta < \\pi$.
      </p>

      <div class="figura-box">
        <svg width="340" height="185" viewBox="0 0 340 185" xmlns="http://www.w3.org/2000/svg" aria-label="Semicírculo de centro O y radio r con regiones sombreadas">
          <!-- Centro O=(170, 155), r=125 -->
          <!-- P=(45, 155), Q=(295, 155) -->
          <!-- theta ≈ 105° -> R = (170 + 125*cos(105°), 155 - 125*sin(105°)) = (137.6, 34.3) -->
          <!-- Región sombreada 1: triángulo POR -->
          <polygon points="45,155 170,155 137.6,34.3" fill="#94a3b8" stroke="#111" stroke-width="1.3"/>
          <!-- Región sombreada 2: segmento circular RQ -->
          <path d="M 137.6 34.3 A 125 125 0 0 1 295 155 Z" fill="#94a3b8" stroke="#111" stroke-width="1.3"/>
          <!-- Semicírculo completo y diámetro -->
          <path d="M 45 155 A 125 125 0 0 1 295 155 Z" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Radios y cuerdas -->
          <line x1="170" y1="155" x2="137.6" y2="34.3" stroke="#111" stroke-width="1.3"/>
          <line x1="137.6" y1="34.3" x2="295" y2="155" stroke="#111" stroke-width="1.3"/>
          <line x1="45" y1="155" x2="137.6" y2="34.3" stroke="#111" stroke-width="1.3"/>
          <!-- Arco del ángulo theta -->
          <path d="M 192 155 A 22 22 0 0 0 164.3 133.7" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="187" y="138" font-family="Georgia, serif" font-style="italic" font-size="14">&theta;</text>
          <!-- Etiquetas -->
          <text x="32" y="172" font-family="Georgia, serif" font-size="14">P</text>
          <text x="165" y="174" font-family="Georgia, serif" font-size="14">O</text>
          <text x="298" y="172" font-family="Georgia, serif" font-size="14">Q</text>
          <text x="132" y="24" font-family="Georgia, serif" font-size="14">R</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(a)</span>Sabiendo que las áreas de las dos regiones sombreadas son iguales, <strong>muestre que</strong> $\\theta = 2\\operatorname{sen}\\theta$.
        </div>
        <span class="puntos">[5]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(b)</span><strong>A partir de lo anterior</strong>, <strong>determine</strong> el valor de $\\theta$.
        </div>
        <span class="puntos">[1]</span>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="27"></tlacuache-renglon>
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
