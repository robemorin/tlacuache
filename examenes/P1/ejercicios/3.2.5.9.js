import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.5. Ángulos de elevación y depresión",
    titulo: "Ángulo de elevación y distancia a una torre",
    tipo: 1,
    puntos: 6,
    traza: "2015NOVStudiesSL01-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Desde el punto $\\text{B}$ se ve una torre vertical. El punto $\\text{B}$ está a $3$ kilómetros (medidos en horizontal) del punto $\\text{S}$, situado en la base de la torre. La altura de la torre, $\\text{TS}$, es igual a $328$ metros.</p>
      <div class="diagrama-centro">
        <svg width="440" height="210" viewBox="0 0 440 210" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
          <!-- Nota no a escala -->
          <text x="425" y="22" text-anchor="end" font-family="Arial, sans-serif" font-weight="bold" font-size="11">la figura no está</text>
          <text x="425" y="36" text-anchor="end" font-family="Arial, sans-serif" font-weight="bold" font-size="11">dibujada a escala</text>
          <!-- Silueta geométrica simple de la torre -->
          <polygon points="105,175 113,80 123,80 131,175" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>
          <ellipse cx="118" cy="76" rx="22" ry="8" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>
          <rect x="115" y="30" width="6" height="40" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>
          <!-- Eje vertical TS y suelo SB -->
          <line x1="118" y1="22" x2="118" y2="175" stroke="#111" stroke-width="1.5"/>
          <line x1="118" y1="175" x2="365" y2="175" stroke="#111" stroke-width="1.5"/>
          <!-- Ángulo recto en S -->
          <polyline points="118,163 130,163 130,175" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Puntos T, S, B -->
          <circle cx="118" cy="22" r="2.5" fill="#111"/>
          <circle cx="118" cy="175" r="2.5" fill="#111"/>
          <circle cx="365" cy="175" r="2.5" fill="#111"/>
          <text x="108" y="24" text-anchor="end">T</text>
          <text x="112" y="193" text-anchor="middle">S</text>
          <text x="372" y="193" text-anchor="middle">B</text>
          <!-- Cota altura 328 m -->
          <line x1="72" y1="22" x2="72" y2="175" stroke="#111" stroke-width="1"/>
          <polygon points="72,22 69,30 75,30" fill="#111"/>
          <polygon points="72,175 69,167 75,167" fill="#111"/>
          <text x="64" y="103" text-anchor="end">328 m</text>
          <!-- Etiqueta distancia 3 km -->
          <text x="242" y="193" text-anchor="middle">3 km</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la altura de la torre, $\\text{TS}$, en kilómetros.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Sobre la figura, <strong>rotule</strong> con una $x$ el ángulo de elevación que hay desde $\\text{B}$ hasta $\\text{T}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor del ángulo de elevación que hay desde $\\text{B}$ hasta $\\text{T}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> $\\text{TB}$, que es la distancia en <strong>kilómetros</strong> que hay desde la parte superior de la torre hasta el punto $\\text{B}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="7" color="gray" alto="28"></tlacuache-renglon>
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
