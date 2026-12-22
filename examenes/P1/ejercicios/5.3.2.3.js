import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Optimización del volumen de una caja sin tapa",
    tipo: 1,
    puntos: 6,
    traza: "2023MAYAISL01-TZ1-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Se construirá una caja rectangular sin tapa a partir de una pieza de cartón que mide $48\\text{ cm}$ por $30\\text{ cm}$.</p>
      <p>Se cortarán cuadrados de igual tamaño en las esquinas del cartón, como indica el sombreado en el diagrama. Luego se doblarán los lados a lo largo de las líneas punteadas para formar la caja.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">el diagrama no está a escala</div>
        <svg width="360" height="215" viewBox="0 0 360 215" xmlns="http://www.w3.org/2000/svg">
          <!-- Cartón exterior -->
          <rect x="45" y="32" width="240" height="150" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <!-- Esquinas sombreadas -->
          <rect x="45" y="32" width="38" height="38" fill="#cbd5e1" stroke="#111" stroke-width="1.2"/>
          <rect x="247" y="32" width="38" height="38" fill="#cbd5e1" stroke="#111" stroke-width="1.2"/>
          <rect x="45" y="144" width="38" height="38" fill="#cbd5e1" stroke="#111" stroke-width="1.2"/>
          <rect x="247" y="144" width="38" height="38" fill="#cbd5e1" stroke="#111" stroke-width="1.2"/>
          <!-- Líneas punteadas -->
          <line x1="83" y1="70" x2="247" y2="70" stroke="#111" stroke-width="1.2" stroke-dasharray="6,4"/>
          <line x1="83" y1="144" x2="247" y2="144" stroke="#111" stroke-width="1.2" stroke-dasharray="6,4"/>
          <line x1="83" y1="70" x2="83" y2="144" stroke="#111" stroke-width="1.2" stroke-dasharray="6,4"/>
          <line x1="247" y1="70" x2="247" y2="144" stroke="#111" stroke-width="1.2" stroke-dasharray="6,4"/>
          <!-- Cota superior 48 -->
          <line x1="45" y1="20" x2="285" y2="20" stroke="#111" stroke-width="1"/>
          <polygon points="45,20 52,17 52,23" fill="#111"/>
          <polygon points="285,20 278,17 278,23" fill="#111"/>
          <text x="165" y="14" font-family="Georgia, serif" font-size="13" text-anchor="middle">48</text>
          <!-- Cota derecha 30 -->
          <line x1="298" y1="32" x2="298" y2="182" stroke="#111" stroke-width="1"/>
          <polygon points="298,32 295,39 301,39" fill="#111"/>
          <polygon points="298,182 295,175 301,175" fill="#111"/>
          <text x="315" y="112" font-family="Georgia, serif" font-size="13" text-anchor="middle">30</text>
          <!-- Cota inferior derecha x -->
          <line x1="247" y1="194" x2="285" y2="194" stroke="#111" stroke-width="1"/>
          <polygon points="247,194 254,191 254,197" fill="#111"/>
          <polygon points="285,194 278,191 278,197" fill="#111"/>
          <text x="266" y="210" font-family="Georgia, serif" font-style="italic" font-size="13" text-anchor="middle">x</text>
        </svg>
      </div>
      <p>El volumen de la caja, en centímetros cúbicos, puede modelarse mediante la función $V(x) = (48 - 2x)(30 - 2x)(x)$, para $0 < x < k$, donde $x$ es la longitud de los lados de los cuadrados retirados, en centímetros.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> el máximo valor posible de $k$ en este contexto.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $x$ que maximiza el volumen de la caja.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Una segunda pieza de cartón de $48\\text{ cm}$ por $30\\text{ cm}$ está dañada y debe retirarse una franja de $2\\text{ cm}$ de ancho de los cuatro lados. Luego se construirá una caja de manera similar a partir del cartón restante.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Calcule</strong> el volumen máximo posible de la caja hecha con la segunda pieza de cartón.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="18" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $k = 15$</span><span style="font-weight:700; white-space:nowrap;">A1 [1]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Máximo de $V(x)$ (gráfica o $V'(x) = 0$): $x = 6\\text{ cm}$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Dimensiones restantes $44\\text{ cm}$ y $26\\text{ cm}$; $V_2(x) = (44 - 2x)(26 - 2x)(x) \\Rightarrow V_{\\max} = 2730\\text{ cm}^3 \\quad (2726.13\\dots\\text{ cm}^3)$</span><span style="font-weight:700; white-space:nowrap;">(A1)(M1) A1 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
