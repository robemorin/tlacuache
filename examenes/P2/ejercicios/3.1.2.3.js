import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.1. Geometría de sólidos (3D)",
    seccion: "3.1.2. Volumen de cuerpos compuestos (prismas, pirámides, cilindros, conos, esferas)",
    titulo: "Volumen de cono y semiesfera con sistema de ecuaciones",
    tipo: 1,
    puntos: 14,
    traza: "2017NOVStudiesSL02-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Un restaurante sirve los postres en copas que tienen forma de cono o forma de semiesfera. Las copas con forma de cono tienen un diámetro de $7.2\\text{ cm}$ y una altura de $11.8\\text{ cm}$, tal y como se muestra en la figura.
      </p>

      <div class="diagrama-centro">
        <div class="no-escala">la figura no está dibujada a escala</div>
        <svg width="460" height="205" viewBox="0 0 460 205" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="13">
          <!-- Copa en forma de cono -->
          <!-- Base pequeña -->
          <ellipse cx="115" cy="182" rx="34" ry="11" fill="#d1d5db" stroke="#111" stroke-width="1.2"/>
          <!-- Cuerpo del cono -->
          <polygon points="55,55 175,55 115,182" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <!-- Boca superior del cono -->
          <ellipse cx="115" cy="55" rx="60" ry="16" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>
          <!-- Cota diámetro 7.2 cm -->
          <line x1="55" y1="24" x2="175" y2="24" stroke="#111" stroke-width="1"/>
          <polyline points="62,20 55,24 62,28" fill="none" stroke="#111" stroke-width="1"/>
          <polyline points="168,20 175,24 168,28" fill="none" stroke="#111" stroke-width="1"/>
          <text x="96" y="17">7.2 cm</text>
          <!-- Cota altura 11.8 cm -->
          <line x1="196" y1="55" x2="196" y2="182" stroke="#111" stroke-width="1"/>
          <polyline points="192,62 196,55 200,62" fill="none" stroke="#111" stroke-width="1"/>
          <polyline points="192,175 196,182 200,175" fill="none" stroke="#111" stroke-width="1"/>
          <text x="204" y="122">11.8 cm</text>

          <!-- Copa en forma de semiesfera -->
          <!-- Base pequeña -->
          <ellipse cx="355" cy="176" rx="34" ry="11" fill="#d1d5db" stroke="#111" stroke-width="1.2"/>
          <!-- Semiesfera -->
          <path d="M 285,112 A 70,70 0 0,0 425,112 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <!-- Boca superior -->
          <ellipse cx="355" cy="112" rx="70" ry="18" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>
          <!-- Radio r -->
          <line x1="355" y1="112" x2="425" y2="112" stroke="#111" stroke-width="1.1"/>
          <polyline points="362,108 355,112 362,116" fill="none" stroke="#111" stroke-width="1"/>
          <polyline points="418,108 425,112 418,116" fill="none" stroke="#111" stroke-width="1"/>
          <text x="387" y="106" font-style="italic">r</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Muestre que</strong> el volumen de una copa con forma de cono es igual a $160\\text{ cm}^3$, redondeando a $3$ cifras significativas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>
        El volumen de una copa con forma de semiesfera es igual a $225\\text{ cm}^3$.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Calcule</strong> el radio, $r$, de una de estas copas con forma de semiesfera.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>
        El restaurante ofrece dos tipos de postre.
      </p>
      <p>
        El <strong>postre normal</strong> es una copa con forma de semiesfera completamente llena de mousse de chocolate. El costo, para el restaurante, del mousse de chocolate para un postre normal es $\\$1.89$.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; <strong>Halle</strong> el costo de $100\\text{ cm}^3$ de mousse de chocolate.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>
        El <strong>postre especial</strong> es una copa con forma de cono que se rellena con dos ingredientes. Primero se rellena de pasta de naranja hasta la mitad de la altura y luego, el volumen restante se rellena de mousse de chocolate.
      </p>

      <div class="diagrama-centro">
        <div class="no-escala">la figura no está dibujada a escala</div>
        <svg width="360" height="205" viewBox="0 0 360 205" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="13">
          <!-- Base pequeña -->
          <ellipse cx="145" cy="182" rx="34" ry="11" fill="#d1d5db" stroke="#111" stroke-width="1.2"/>
          <!-- Parte superior: mousse de chocolate (oscuro) -->
          <polygon points="85,55 205,55 175,118.5 115,118.5" fill="#4b5563" stroke="#111" stroke-width="1.2"/>
          <!-- Parte inferior: pasta de naranja (gris medio) -->
          <polygon points="115,118.5 175,118.5 145,182" fill="#9ca3af" stroke="#111" stroke-width="1.2"/>
          <!-- Boca superior -->
          <ellipse cx="145" cy="55" rx="60" ry="15" fill="#6b7280" stroke="#111" stroke-width="1.2"/>
          <!-- Cota diámetro 7.2 cm -->
          <line x1="85" y1="24" x2="205" y2="24" stroke="#111" stroke-width="1"/>
          <polyline points="92,20 85,24 92,28" fill="none" stroke="#111" stroke-width="1"/>
          <polyline points="198,20 205,24 198,28" fill="none" stroke="#111" stroke-width="1"/>
          <text x="126" y="17">7.2 cm</text>
          <!-- Líneas punteadas horizontales -->
          <line x1="205" y1="55" x2="265" y2="55" stroke="#111" stroke-width="0.9" stroke-dasharray="4,3"/>
          <line x1="175" y1="118.5" x2="232" y2="118.5" stroke="#111" stroke-width="0.9" stroke-dasharray="4,3"/>
          <line x1="145" y1="182" x2="265" y2="182" stroke="#111" stroke-width="0.9" stroke-dasharray="4,3"/>
          <!-- Cota 5.9 cm -->
          <line x1="218" y1="118.5" x2="218" y2="182" stroke="#111" stroke-width="1"/>
          <polyline points="214,125 218,118.5 222,125" fill="none" stroke="#111" stroke-width="1"/>
          <polyline points="214,175 218,182 222,175" fill="none" stroke="#111" stroke-width="1"/>
          <text x="223" y="155">5.9 cm</text>
          <!-- Cota 11.8 cm -->
          <line x1="255" y1="55" x2="255" y2="182" stroke="#111" stroke-width="1"/>
          <polyline points="251,62 255,55 259,62" fill="none" stroke="#111" stroke-width="1"/>
          <polyline points="251,175 255,182 259,175" fill="none" stroke="#111" stroke-width="1"/>
          <text x="263" y="118">11.8 cm</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) &nbsp; <strong>Muestre que</strong> en cada postre especial hay $20\\text{ cm}^3$ de pasta de naranja.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>
        El costo, para el restaurante, de $100\\text{ cm}^3$ de pasta de naranja es $\\$7.42$.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) &nbsp; <strong>Halle</strong> el costo total de los ingredientes que se utilizan en un postre especial.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>
        El chef del restaurante prepara $50$ postres; $x$ postres normales e $y$ postres especiales. El costo de los ingredientes para los $50$ postres es igual a $\\$111.44$.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) &nbsp; <strong>Halle</strong> el valor de $x$.</div>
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
