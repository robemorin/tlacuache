import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.4. Aproximación y error",
    seccion: "1.4.1. Error de estimación",
    titulo: "Cotas de error y trigonometría en un poste piramidal",
    tipo: 1,
    puntos: 7,
    traza: "2023MAYAISL01-TZ1-11"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Se colocarán postes verticales alrededor del borde exterior de un parque infantil. Cada poste está formado por un ortoedro con una pirámide recta de base cuadrada en la parte superior.</p>
      <p>La parte del ortoedro del poste se fabrica a máquina de modo que su anchura —y por tanto la anchura de la pirámide— es exactamente de $20\\text{ cm}$. La longitud desde el vértice de la pirámide, $\\text{A}$, hasta cualquier esquina de la base de la pirámide es de $14.6\\text{ cm}$, pero esta medida solo tiene una precisión hasta la décima de centímetro más cercana. El poste se muestra en el diagrama.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">el diagrama no está a escala</div>
        <svg width="340" height="205" viewBox="0 0 340 205" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="postGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#cbd5e1"/>
              <stop offset="100%" stop-color="#ffffff"/>
            </linearGradient>
          </defs>
          <!-- Cuerpo del ortoedro -->
          <polygon points="75,110 215,110 215,195 75,195" fill="url(#postGrad)"/>
          <polygon points="215,110 285,78 285,163 215,195" fill="url(#postGrad)"/>
          <line x1="75" y1="110" x2="75" y2="195" stroke="#94a3b8" stroke-width="1"/>
          <line x1="215" y1="110" x2="215" y2="195" stroke="#94a3b8" stroke-width="1"/>
          <line x1="285" y1="78" x2="285" y2="163" stroke="#94a3b8" stroke-width="1"/>
          <!-- Base de la pirámide E-B-C-D -->
          <line x1="75" y1="110" x2="215" y2="110" stroke="#111" stroke-width="1.5"/>
          <line x1="215" y1="110" x2="285" y2="78" stroke="#111" stroke-width="1.5"/>
          <line x1="75" y1="110" x2="145" y2="78" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/>
          <line x1="145" y1="78" x2="285" y2="78" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/>
          <!-- Aristas desde el vértice A(180, 32) -->
          <line x1="180" y1="32" x2="75" y2="110" stroke="#111" stroke-width="1.5"/>
          <line x1="180" y1="32" x2="215" y2="110" stroke="#111" stroke-width="1.5"/>
          <line x1="180" y1="32" x2="285" y2="78" stroke="#111" stroke-width="1.5"/>
          <line x1="180" y1="32" x2="145" y2="78" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/>
          <!-- Apotema AH (H punto medio de BC: (250, 94)) -->
          <line x1="180" y1="32" x2="250" y2="94" stroke="#111" stroke-width="1.2"/>
          <!-- Símbolo ángulo recto en H -->
          <polyline points="242,98 247,91 255,87" fill="none" stroke="#111" stroke-width="1"/>
          <!-- Etiquetas -->
          <text x="180" y="24" font-family="Georgia, serif" font-size="14" text-anchor="middle">A</text>
          <text x="64" y="116" font-family="Georgia, serif" font-size="14">E</text>
          <text x="217" y="125" font-family="Georgia, serif" font-size="14">B</text>
          <text x="290" y="83" font-family="Georgia, serif" font-size="14">C</text>
          <text x="140" y="92" font-family="Georgia, serif" font-size="14">D</text>
          <text x="255" y="106" font-family="Georgia, serif" font-size="13">H</text>
          <text x="145" y="126" font-family="Georgia, serif" font-size="13" text-anchor="middle">20</text>
          <text x="242" y="50" font-family="Georgia, serif" font-size="13">14.6</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la cota superior y la cota inferior para las posibles longitudes de la arista $\\text{AC}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>El punto $\\text{H}$ es el punto medio de $\\text{BC}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Determine</strong> la cota superior y la cota inferior para $\\text{AH}$, la apotema (altura inclinada) de la pirámide.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>Para que el poste sea seguro para los niños, el ángulo entre la apotema y la base de la pirámide debe ser menor que $22^\\circ$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Muestre que</strong> este poste es seguro para los niños. <strong>Justifique</strong> su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="18" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) Cota inferior: $14.55\\text{ cm}$; cota superior: $14.65\\text{ cm}$</span><span style="font-weight:700; white-space:nowrap;">A1A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $\\text{AH}_{\\min} = \\sqrt{14.55^2 - 10^2} = 10.6\\text{ cm} \\ (10.5689\\dots)$; $\\text{AH}_{\\max} = \\sqrt{14.65^2 - 10^2} = 10.7\\text{ cm} \\ (10.7061\\dots)$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1) A1 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Ángulo máximo: $\\cos\\theta = \\dfrac{10}{10.7061\\dots} \\Rightarrow \\theta = 20.9^\\circ \\ (20.9265\\dots^\\circ) < 22^\\circ$, por tanto el poste es seguro.</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 AG [2]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
