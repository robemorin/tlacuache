import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.2. Cálculo diferencial",
    seccion: "5.2.3. Rectas tangentes y normales",
    titulo: "Recta normal a curva cúbica para longitud de un puente",
    tipo: 1,
    puntos: 7,
    traza: "2023NOVAISL01-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El diagrama muestra un mapa que contiene una carretera larga y sinuosa que pasa junto a un lago. La forma de la carretera puede modelizarse mediante la función $r(x) = (x+2)^3 + 3x^2 - 2x$. Todas las distancias en el mapa están en kilómetros.</p>
      <p>El hospital local está ubicado en el punto $\\text{H}$, que tiene coordenadas $(-2, 16)$.</p>
      <p>Para ahorrar tiempo durante emergencias, la comunidad local planea la construcción de un puente sobre el lago. El puente se construirá de manera que sea normal a la carretera en el punto $\\text{H}$ y conecte el hospital con el punto $\\text{G}$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">diagrama no dibujado a escala</div>
        <svg width="300" height="220" viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="10" width="260" height="200" fill="#fff" stroke="black" stroke-width="1.2"/>
          <!-- Lago -->
          <path d="M 105,205 C 95,165 100,95 110,55 C 118,30 132,35 135,65 C 142,115 148,165 138,205 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
          <text x="122" y="115" font-family="Arial, sans-serif" font-size="11" text-anchor="middle" fill="#334155">lago</text>
          <!-- Carretera (curva cúbica) -->
          <path d="M 85,205 C 95,120 105,22 122,22 C 138,22 155,200 178,200 C 195,200 205,110 212,15" fill="none" stroke="black" stroke-width="1.8"/>
          <!-- Puente G-H -->
          <line x1="93" y1="142" x2="152" y2="134" stroke="black" stroke-width="1.8"/>
          <circle cx="93" cy="142" r="3.2" fill="black"/>
          <text x="82" y="148" font-family="Georgia, serif" font-size="11.5" text-anchor="end">G</text>
          <circle cx="152" cy="134" r="3.2" fill="black"/>
          <text x="158" y="137" font-family="Georgia, serif" font-size="11">H(-2, 16)</text>
          <!-- Símbolo hospital -->
          <rect x="164" y="146" width="20" height="20" rx="2" fill="none" stroke="black" stroke-width="1.2"/>
          <line x1="174" y1="150" x2="174" y2="162" stroke="black" stroke-width="2.5"/>
          <line x1="168" y1="156" x2="180" y2="156" stroke="black" stroke-width="2.5"/>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Usando su calculadora de pantalla gráfica, <strong>halle</strong> el valor de $r'(-2)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la ecuación de la recta normal a $r(x)$ en el punto $\\text{H}$, que puede usarse para modelizar el nuevo puente.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>A partir de lo anterior, determine</strong> la longitud del nuevo puente.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="18" color="gray" alto="28"></tlacuache-renglon>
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
