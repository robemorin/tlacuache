import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Regla del coseno, seno y división de terreno triangular",
    tipo: 1,
    puntos: 14,
    traza: "2022MAYAASL02-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner" style="margin-top:0;">Sección B</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> 
        Conteste <strong>todas</strong> las preguntas en el cuadernillo de respuestas provisto. Empiece una página nueva para cada respuesta. <strong>No</strong> escriba soluciones en esta página.
      </p>

      <span class="puntuacion-max">[Puntuación máxima: 14]</span>
      </div>

      <p>Un agricultor clava en el suelo unos postes en los puntos $A$, $B$ y $C$ para marcar los límites de un terreno triangular dentro de su propiedad.</p>
      <p>Desde el punto $A$, camina hacia el oeste $230$ metros hasta llegar al punto $B$.<br>
      Desde el punto $B$, camina $175$ metros con una demora de $063^\\circ$ hasta llegar al punto $C$.</p>
      <p>Toda esta información se representa en la siguiente figura.</p>

      <div class="figura-box">
        <div class="figura-nota">la figura no está dibujada a escala</div>
        <svg width="360" height="150" viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triángulo ABC con AB = 230 m horizontal, BC = 175 m y demora de 63 grados desde B">
          <!-- Norte desde B(50,125) -->
          <line x1="50" y1="125" x2="50" y2="25" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
          <polygon points="46,28 50,18 54,28" fill="#111"/>
          <text x="45" y="13" font-family="Arial, sans-serif" font-size="12" font-weight="700">N</text>
          <!-- Triángulo B(50,125), A(310,125), C(220,42) -->
          <polygon points="50,125 310,125 220,42" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Arco 63° -->
          <path d="M 50 97 A 28 28 0 0 1 73 105" fill="none" stroke="#111" stroke-width="1.1"/>
          <text x="58" y="96" font-family="Georgia, serif" font-size="12">63°</text>
          <!-- Etiquetas -->
          <text x="34" y="130" font-family="Georgia, serif" font-size="13">B</text>
          <text x="316" y="130" font-family="Georgia, serif" font-size="13">A</text>
          <text x="216" y="34" font-family="Georgia, serif" font-size="13">C</text>
          <text x="115" y="75" font-family="Georgia, serif" font-size="12">175 m</text>
          <text x="168" y="143" font-family="Georgia, serif" font-size="12">230 m</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> <strong>Halle</strong> la distancia que hay entre el punto $A$ y el punto $C$.</div>
        <span class="puntos">[4]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> <strong>Halle</strong> el área de este terreno.</div>
        <span class="puntos">[2]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span> <strong>Halle</strong> $C\\hat{A}B$.</div>
        <span class="puntos">[3]</span>
      </div>

      <p>El agricultor quiere dividir el terreno en dos partes. Para ello clavará un poste en el punto $D$, que está entre $A$ y $C$. Quiere que el límite $BD$ divida el terreno de modo tal que las dos partes tengan la misma área. Toda esta información se representa en la siguiente figura.</p>

      <div class="figura-box">
        <div class="figura-nota">la figura no está dibujada a escala</div>
        <svg width="360" height="130" viewBox="0 0 360 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triángulo ABC dividido por el segmento punteado BD en dos áreas iguales">
          <polygon points="50,108 310,108 220,25" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Segmento BD -->
          <line x1="50" y1="108" x2="265" y2="66.5" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
          <circle cx="265" cy="66.5" r="2.5" fill="#111"/>
          <text x="34" y="113" font-family="Georgia, serif" font-size="13">B</text>
          <text x="316" y="113" font-family="Georgia, serif" font-size="13">A</text>
          <text x="216" y="18" font-family="Georgia, serif" font-size="13">C</text>
          <text x="273" y="68" font-family="Georgia, serif" font-size="13">D</text>
          <text x="115" y="58" font-family="Georgia, serif" font-size="12">175 m</text>
          <text x="168" y="125" font-family="Georgia, serif" font-size="12">230 m</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(d)</span> <strong>Halle</strong> la distancia que hay entre el punto $B$ y el punto $D$.</div>
        <span class="puntos">[5]</span>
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
