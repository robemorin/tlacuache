import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.1. Geometría de sólidos (3D)",
    seccion: "3.1.2. Volumen de cuerpos compuestos (prismas, pirámides, cilindros, conos, esferas)",
    titulo: "Volumen y área superficial de depósito piramidal truncado",
    tipo: 1,
    puntos: 14,
    traza: "2021NOVAISL02-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un depósito de agua de gran tamaño tiene la forma de un trozo de pirámide recta invertida, cuya base cuadrada horizontal mide $80$ metros de lado. El punto $\\text{C}$ es el centro de la base cuadrada y el punto $\\text{V}$ es el vértice de la pirámide.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="340" height="215" viewBox="0 0 340 215" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrow4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#111"/>
            </marker>
          </defs>
          <!-- Base superior (cuadrado en perspectiva): TL(145,25), TR(265,45), BR(185,105), BL(65,85) -->
          <!-- Centro C = (165, 65) -->
          <!-- Base inferior (paralela, 6m abajo): tl(150,70), tr(235,85), br(180,128), bl(95,113) -->
          <!-- Vértice V = (165, 195) -->
          <!-- Aristas ocultas hacia V -->
          <line x1="95" y1="113" x2="165" y2="195" stroke="#555" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="180" y1="128" x2="165" y2="195" stroke="#555" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="235" y1="85" x2="165" y2="195" stroke="#555" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="150" y1="70" x2="165" y2="195" stroke="#555" stroke-width="1" stroke-dasharray="4,3"/>
          <!-- Altura CV -->
          <line x1="165" y1="65" x2="165" y2="195" stroke="#555" stroke-width="1" stroke-dasharray="3,3"/>
          <!-- Sección transversal MNOP (M en medio de BL-BR=(125,95), P en medio de TL-TR=(205,35), N=(137,120), O=(192,77)) -->
          <line x1="125" y1="95" x2="205" y2="35" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="125" y1="95" x2="137" y2="120" stroke="#111" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="205" y1="35" x2="192" y2="77" stroke="#111" stroke-width="1" stroke-dasharray="3,3"/>
          <!-- Base superior -->
          <polygon points="145,25 265,45 185,105 65,85" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Base inferior -->
          <polygon points="150,70 235,85 180,128 95,113" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Aristas laterales del tronco -->
          <line x1="65" y1="85" x2="95" y2="113" stroke="#111" stroke-width="1.3"/>
          <line x1="185" y1="105" x2="180" y2="128" stroke="#111" stroke-width="1.3"/>
          <line x1="265" y1="45" x2="235" y2="85" stroke="#111" stroke-width="1.3"/>
          <line x1="145" y1="25" x2="150" y2="70" stroke="#111" stroke-width="1.1"/>
          <!-- Puntos -->
          <circle cx="165" cy="65" r="2.2" fill="#111"/>
          <circle cx="165" cy="195" r="2.2" fill="#111"/>
          <circle cx="125" cy="95" r="2.2" fill="#111"/>
          <circle cx="205" cy="35" r="2.2" fill="#111"/>
          <circle cx="137" cy="120" r="2.2" fill="#111"/>
          <circle cx="192" cy="77" r="2.2" fill="#111"/>
          <!-- Etiquetas -->
          <text x="152" y="61" font-family="Georgia, serif" font-size="13" fill="#111">C</text>
          <text x="171" y="203" font-family="Georgia, serif" font-size="13" fill="#111">V</text>
          <text x="110" y="103" font-family="Georgia, serif" font-size="12" fill="#111">M</text>
          <text x="125" y="135" font-family="Georgia, serif" font-size="12" fill="#111">N</text>
          <text x="198" y="76" font-family="Georgia, serif" font-size="12" fill="#111">O</text>
          <text x="208" y="31" font-family="Georgia, serif" font-size="12" fill="#111">P</text>
          <!-- Cotas -->
          <line x1="60" y1="78" x2="140" y2="18" stroke="#111" stroke-width="0.9" marker-start="url(#arrow4)" marker-end="url(#arrow4)"/>
          <text x="86" y="42" font-family="Georgia, serif" font-size="12" fill="#111">80</text>
          <line x1="100" y1="104" x2="146" y2="66" stroke="#111" stroke-width="0.9" marker-start="url(#arrow4)" marker-end="url(#arrow4)"/>
          <text x="114" y="77" font-family="Georgia, serif" font-size="12" fill="#111">60</text>
          <line x1="274" y1="45" x2="274" y2="85" stroke="#111" stroke-width="0.9" marker-start="url(#arrow4)" marker-end="url(#arrow4)"/>
          <text x="280" y="69" font-family="Georgia, serif" font-size="12" fill="#111">6</text>
        </svg>
      </div>

      <p>La parte inferior del depósito es un cuadrado de $60$ metros de lado que es paralelo a la base de la pirámide, de modo que la profundidad del depósito es igual a $6$ metros, como se muestra en la figura.</p>
      <p>La segunda figura muestra una sección transversal vertical ($\\text{MNOPC}$) del depósito.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="320" height="110" viewBox="0 0 320 110" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrow4b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#111"/>
            </marker>
          </defs>
          <!-- Trapecio MNOP -->
          <line x1="40" y1="30" x2="260" y2="30" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/>
          <polyline points="40,30 70,80 230,80 260,30" fill="none" stroke="#111" stroke-width="1.4"/>
          <circle cx="40" cy="30" r="2.3" fill="#111"/>
          <circle cx="150" cy="30" r="2.3" fill="#111"/>
          <circle cx="260" cy="30" r="2.3" fill="#111"/>
          <circle cx="70" cy="80" r="2.3" fill="#111"/>
          <circle cx="230" cy="80" r="2.3" fill="#111"/>
          <!-- Etiquetas -->
          <text x="24" y="33" font-family="Georgia, serif" font-size="13" fill="#111">M</text>
          <text x="145" y="46" font-family="Georgia, serif" font-size="13" fill="#111">C</text>
          <text x="266" y="33" font-family="Georgia, serif" font-size="13" fill="#111">P</text>
          <text x="58" y="94" font-family="Georgia, serif" font-size="13" fill="#111">N</text>
          <text x="234" y="94" font-family="Georgia, serif" font-size="13" fill="#111">O</text>
          <!-- Cotas -->
          <line x1="40" y1="16" x2="260" y2="16" stroke="#111" stroke-width="0.9" marker-start="url(#arrow4b)" marker-end="url(#arrow4b)"/>
          <text x="143" y="12" font-family="Georgia, serif" font-size="12" fill="#111">80</text>
          <line x1="70" y1="95" x2="230" y2="95" stroke="#111" stroke-width="0.9" marker-start="url(#arrow4b)" marker-end="url(#arrow4b)"/>
          <text x="143" y="108" font-family="Georgia, serif" font-size="12" fill="#111">60</text>
          <line x1="282" y1="30" x2="282" y2="80" stroke="#111" stroke-width="0.9" marker-start="url(#arrow4b)" marker-end="url(#arrow4b)"/>
          <text x="288" y="60" font-family="Georgia, serif" font-size="12" fill="#111">6</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el ángulo de depresión desde $\\text{M}$ hasta $\\text{N}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b)
          <div class="subapartado">(i) <strong>Halle</strong> $\\text{CV}$.</div>
          <div class="subapartado">(ii) <strong>A partir de lo anterior o de cualquier otro modo, muestre que</strong> el volumen del depósito es igual a $29\\,600\\text{ m}^3$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>

      <p>Cada día se utilizan $80\\text{ m}^3$ de agua del depósito para regar.</p>
      <p>Joshua afirma que, si no hay más agua que entre al depósito o que salga de él, cuando el depósito está lleno hay suficiente agua para regar durante al menos un año.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Hallando un valor que resulte apropiado, <strong>determine</strong> si Joshua tiene razón.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Para evitar que haya fugas de agua, se han pintado las cinco caras interiores del depósito con un material impermeable.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> el área que se ha pintado.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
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
