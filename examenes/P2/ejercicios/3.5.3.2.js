import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.3. Área de coronas circulares",
    titulo: "Trigonometría, arcos y corona circular en pista atletismo",
    tipo: 1,
    puntos: 15,
    traza: "2023NOVAISL02-TZ2-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Madhu está diseñando una pista de atletismo para el campus de su colegio. El siguiente diagrama muestra una porción incompleta de la pista.</p>
      <p>Madhu quiere diseñar la pista de modo que el borde interior sea una curva suave desde el punto $\\text{A}$ hasta el punto $\\text{B}$, y el otro borde sea una curva suave desde el punto $\\text{C}$ hasta el punto $\\text{D}$. La distancia entre los puntos $\\text{A}$ y $\\text{B}$ es de $50$ metros.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">diagrama no dibujado a escala</div>
        <svg width="420" height="145" viewBox="0 0 420 145" xmlns="http://www.w3.org/2000/svg">
          <!-- Left straight track segment -->
          <polygon points="150,30 165,42 105,122 90,110" fill="#a8a8a8" stroke="#111" stroke-width="1.2"/>
          <line x1="157.5" y1="36" x2="97.5" y2="116" stroke="#111" stroke-width="0.9"/>
          <!-- Right straight track segment -->
          <polygon points="270,30 255,42 315,122 330,110" fill="#a8a8a8" stroke="#111" stroke-width="1.2"/>
          <line x1="262.5" y1="36" x2="322.5" y2="116" stroke="#111" stroke-width="0.9"/>
          <!-- Dashed line AB -->
          <line x1="165" y1="42" x2="255" y2="42" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/>
          <!-- Points B, M, A -->
          <circle cx="165" cy="42" r="2.8" fill="#111"/>
          <circle cx="210" cy="42" r="2.8" fill="#111"/>
          <circle cx="255" cy="42" r="2.8" fill="#111"/>
          <!-- Labels -->
          <text x="148" y="25" text-anchor="middle" font-family="Georgia, serif" font-size="13">D</text>
          <text x="169" y="36" text-anchor="start" font-family="Georgia, serif" font-size="13">B</text>
          <text x="210" y="34" text-anchor="middle" font-family="Georgia, serif" font-size="13">M</text>
          <text x="251" y="36" text-anchor="end" font-family="Georgia, serif" font-size="13">A</text>
          <text x="272" y="25" text-anchor="middle" font-family="Georgia, serif" font-size="13">C</text>
          <text x="210" y="59" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="12">50 metros</text>
          <!-- Track pointers -->
          <text x="82" y="64" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="12">pista</text>
          <line x1="86" y1="60" x2="128" y2="60" stroke="#111" stroke-width="1"/>
          <text x="338" y="64" text-anchor="start" font-family="Arial, Helvetica, sans-serif" font-size="12">pista</text>
          <line x1="292" y1="60" x2="334" y2="60" stroke="#111" stroke-width="1"/>
        </svg>
      </div>

      <p>Para crear una curva suave, Madhu camina primero hasta $\\text{M}$, el punto medio de $[\\text{AB}]$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la longitud de $[\\text{BM}]$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>A continuación, Madhu camina $20$ metros en una dirección perpendicular a $[\\text{AB}]$ para llegar desde el punto $\\text{M}$ hasta el punto $\\text{F}$. El punto $\\text{F}$ es el centro de una circunferencia cuyo arco formará la curva suave entre los puntos $\\text{A}$ y $\\text{B}$ en la pista, como se muestra en el siguiente diagrama.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">diagrama no dibujado a escala</div>
        <svg width="420" height="175" viewBox="0 0 420 175" xmlns="http://www.w3.org/2000/svg">
          <!-- Center F = (210, 118), B = (165, 72), A = (255, 72) -> r_inner = sqrt(45^2 + 46^2) = 64.35 -->
          <!-- Outer arc radius = 84.35 -->
          <!-- Left straight track -->
          <polygon points="150,60 165,72 105,152 90,140" fill="#a8a8a8" stroke="#111" stroke-width="1.2"/>
          <line x1="157.5" y1="66" x2="97.5" y2="146" stroke="#111" stroke-width="0.9"/>
          <!-- Right straight track -->
          <polygon points="270,60 255,72 315,152 330,140" fill="#a8a8a8" stroke="#111" stroke-width="1.2"/>
          <line x1="262.5" y1="66" x2="322.5" y2="146" stroke="#111" stroke-width="0.9"/>
          <!-- Smooth circular arcs AB and DC -->
          <path d="M 165 72 A 64.35 64.35 0 0 1 255 72" fill="none" stroke="#111" stroke-width="1.3"/>
          <path d="M 150 60 A 84.35 84.35 0 0 1 270 60" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Dashed lines AB, FM, FB, FA -->
          <line x1="165" y1="72" x2="255" y2="72" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/>
          <line x1="210" y1="72" x2="210" y2="118" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/>
          <line x1="165" y1="72" x2="210" y2="118" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/>
          <line x1="255" y1="72" x2="210" y2="118" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/>
          <!-- Points -->
          <circle cx="165" cy="72" r="2.8" fill="#111"/>
          <circle cx="210" cy="72" r="2.8" fill="#111"/>
          <circle cx="255" cy="72" r="2.8" fill="#111"/>
          <circle cx="210" cy="118" r="2.8" fill="#111"/>
          <!-- Labels -->
          <text x="145" y="55" text-anchor="middle" font-family="Georgia, serif" font-size="13">D</text>
          <text x="169" y="66" text-anchor="start" font-family="Georgia, serif" font-size="13">B</text>
          <text x="210" y="65" text-anchor="middle" font-family="Georgia, serif" font-size="13">M</text>
          <text x="251" y="66" text-anchor="end" font-family="Georgia, serif" font-size="13">A</text>
          <text x="275" y="55" text-anchor="middle" font-family="Georgia, serif" font-size="13">C</text>
          <text x="210" y="135" text-anchor="middle" font-family="Georgia, serif" font-size="13">F</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b)
          <div class="subapartado">(i) <strong>Halle</strong> la longitud de $[\\text{BF}]$.</div>
          <div class="subapartado">(ii) <strong>Halle</strong> $\\text{B}\\hat{\\text{F}}\\text{M}$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>A partir de lo anterior, halle</strong> la longitud del arco $\\text{AB}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>El borde exterior de la pista, de $\\text{C}$ a $\\text{D}$, es también un arco circular con centro $\\text{F}$, de manera que la pista tiene $2$ metros de ancho.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Calcule</strong> el área de la porción curva de la pista, $\\text{ABDC}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>La base de la pista estará hecha de hormigón con una profundidad de $12\\text{ cm}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Calcule</strong> el volumen de hormigón necesario para crear la porción curva de la pista.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
