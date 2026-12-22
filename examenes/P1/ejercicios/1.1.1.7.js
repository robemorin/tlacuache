import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.1. Operaciones numéricas",
    seccion: "1.1.1. Notación científica",
    titulo: "Área de la Tierra y notación científica",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYStudiesSL01-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Suponga que la Tierra es una esfera de radio $r = 6.38 \\times 10^3\\text{ km}$.</p>
      <div class="diagrama-centro">
        <svg width="220" height="190" viewBox="0 0 220 190" aria-label="Esfera de la Tierra con radio r">
          <circle cx="110" cy="95" r="76" fill="none" stroke="#111" stroke-width="1.5"/>
          <path d="M 34 95 A 76 24 0 0 0 186 95" fill="none" stroke="#111" stroke-width="1.3"/>
          <path d="M 34 95 A 76 24 0 0 1 186 95" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,5"/>
          <circle cx="110" cy="95" r="2.2" fill="#111"/>
          <line x1="110" y1="95" x2="186" y2="95" stroke="#111" stroke-width="1.3"/>
          <polygon points="186,95 178,91 178,99" fill="#111"/>
          <text x="110" y="55" text-anchor="middle" font-family="Georgia, serif" font-size="14">Tierra</text>
          <text x="148" y="88" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="14">r</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; (i) &nbsp; <strong>Calcule</strong> el área de la superficie de la Tierra en $\\text{km}^2$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp; <strong>Escriba</strong> la respuesta dada en el apartado (a)(i) en la forma $a \\times 10^k$, donde $1 \\le a < 10$ y $k \\in \\mathbb{Z}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <p>La superficie de la Tierra que está cubierta por agua ocupa un área aproximada de $3.61 \\times 10^8\\text{ km}^2$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Calcule</strong> el porcentaje de la superficie de la Tierra que está cubierta por agua.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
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
