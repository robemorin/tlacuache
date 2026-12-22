import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Optimización del volumen de una bandeja con derivadas",
    tipo: 1,
    puntos: 19,
    traza: "2016MAYStudiesSL02-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> A Hugo le dan un trozo rectangular de cartulina fina de $16\\text{ cm}$ por $10\\text{ cm}$. Decide utilizarlo para diseñar una bandeja.</p>
      <p>De las esquinas recorta los cuadrados sombreados, que miden $x\\text{ cm}$ de lado, tal y como se muestra en la siguiente figura.</p>

      <div class="diagrama-centro">
        <svg width="480" height="215" viewBox="0 0 480 215" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="13">
          <defs>
            <marker id="arr" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
              <path d="M 0,1 L 7,4 L 0,7 Z" fill="#111"/>
            </marker>
            <marker id="arr-rev" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
              <path d="M 7,1 L 0,4 L 7,7 Z" fill="#111"/>
            </marker>
          </defs>
          <text x="415" y="20" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="12">la figura no está</text>
          <text x="415" y="35" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="12">dibujada a escala</text>
          <!-- Rectángulo principal: x=65..345 (w=280), y=45..200 (h=155) -->
          <rect x="65" y="45" width="280" height="155" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <!-- 4 cuadrados sombreados de lado 42 -->
          <rect x="65" y="45" width="42" height="42" fill="#cbd5e1" stroke="#111" stroke-width="1"/>
          <rect x="303" y="45" width="42" height="42" fill="#cbd5e1" stroke="#111" stroke-width="1"/>
          <rect x="65" y="158" width="42" height="42" fill="#cbd5e1" stroke="#111" stroke-width="1"/>
          <rect x="303" y="158" width="42" height="42" fill="#cbd5e1" stroke="#111" stroke-width="1"/>
          <!-- Bordes punteados interiores de los cuadrados -->
          <polyline points="65,87 107,87 107,45" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
          <polyline points="303,45 303,87 345,87" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
          <polyline points="65,158 107,158 107,200" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
          <polyline points="303,200 303,158 345,158" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
          <!-- Flecha superior 16 cm -->
          <line x1="70" y1="30" x2="340" y2="30" stroke="#111" stroke-width="1.2" marker-start="url(#arr-rev)" marker-end="url(#arr)"/>
          <text x="205" y="23" text-anchor="middle">16 cm</text>
          <!-- Flecha derecha 10 cm -->
          <line x1="362" y1="50" x2="362" y2="195" stroke="#111" stroke-width="1.2" marker-start="url(#arr-rev)" marker-end="url(#arr)"/>
          <text x="392" y="127" text-anchor="middle">10 cm</text>
          <!-- Flecha x -->
          <line x1="70" y1="100" x2="102" y2="100" stroke="#111" stroke-width="1.2" marker-start="url(#arr-rev)" marker-end="url(#arr)"/>
          <text x="86" y="114" text-anchor="middle" font-style="italic">x</text>
        </svg>
      </div>

      <p>Dobla lo que queda de cartulina para hacer una bandeja, como se muestra en la siguiente figura.</p>

      <div class="diagrama-centro">
        <svg width="460" height="82" viewBox="0 0 460 82" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12">
          <text x="395" y="20" text-anchor="middle" font-weight="700">la figura no está</text>
          <text x="395" y="35" text-anchor="middle" font-weight="700">dibujada a escala</text>
          <!-- Bandeja 3D abierta -->
          <!-- Parte superior abierta -->
          <polygon points="160,14 295,14 245,48 110,48" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Cara frontal -->
          <polygon points="110,48 245,48 245,68 110,68" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Cara derecha -->
          <polygon points="245,48 295,14 295,34 245,68" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Arista interior vertical izquierda trasera -->
          <line x1="160" y1="14" x2="160" y2="34" stroke="#111" stroke-width="1"/>
          <line x1="160" y1="34" x2="265" y2="34" stroke="#111" stroke-width="1"/>
          <line x1="160" y1="34" x2="139" y2="48" stroke="#111" stroke-width="1"/>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong>, <strong>en función de $x$</strong>, la longitud y la anchura de la bandeja.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) (i) <strong>Indique</strong> si el valor de $x$ puede ser igual a $5$. Dé una razón que justifique su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Escriba</strong> el intervalo de posibles valores de $x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Muestre que</strong> el volumen, $V\\text{ cm}^3$, de esta bandeja viene dado por
          $$V = 4x^3 - 52x^2 + 160x.$$
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> $\\dfrac{\\mathrm{d}V}{\\mathrm{d}x}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Utilizando la respuesta al apartado (d)</strong>, <strong>halle</strong> el valor de $x$ que maximiza el volumen de la bandeja.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Calcule</strong> el volumen máximo de la bandeja.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) <strong>Dibuje aproximadamente</strong> el gráfico de $V = 4x^3 - 52x^2 + 160x$, para esos posibles valores de $x$ que halló en el apartado (b)(ii) y siendo $0 \\le V \\le 200$. Rotule claramente el punto máximo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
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
