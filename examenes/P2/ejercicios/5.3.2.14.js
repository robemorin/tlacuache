import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Optimización del volumen de un cono y área superficial",
    tipo: 1,
    puntos: 11,
    traza: "2020NOVStudiesSL02-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Hyungmin diseña una fuente de cemento para pájaros. Esta fuente para pájaros se apoya en un pedestal, tal y como se muestra en la siguiente figura.
      </p>

      <div class="diagrama-centro">
        <div class="figura-nota">la figura no está dibujada a escala</div>
        <svg width="360" height="215" viewBox="0 0 360 215" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif;">
          <!-- Elipse superior del cono -->
          <ellipse cx="170" cy="30" rx="85" ry="16" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Lados del cono -->
          <line x1="85" y1="30" x2="170" y2="105" stroke="#111" stroke-width="1.3"/>
          <line x1="255" y1="30" x2="170" y2="105" stroke="#111" stroke-width="1.3"/>
          <!-- Radio r y altura h punteados -->
          <line x1="170" y1="30" x2="255" y2="30" stroke="#111" stroke-width="1.1" stroke-dasharray="4,4"/>
          <line x1="170" y1="30" x2="170" y2="105" stroke="#111" stroke-width="1.1" stroke-dasharray="4,4"/>
          <!-- Ángulo recto -->
          <polyline points="170,39 179,39 179,30" fill="none" stroke="#111" stroke-width="1"/>
          <!-- Flecha generatriz 50 -->
          <line x1="82" y1="38" x2="165" y2="111" stroke="#111" stroke-width="1"/>
          <text x="108" y="88" font-size="14">50</text>
          <text x="210" y="25" font-style="italic" font-size="14">r</text>
          <text x="156" y="70" font-style="italic" font-size="14">h</text>
          <!-- Pedestal simplificado -->
          <path d="M 162,102 C 160,128 142,145 144,162 C 146,178 158,185 138,204 L 202,204 C 182,185 194,178 196,162 C 198,145 180,128 178,102" fill="#e2e8f0" stroke="#475569" stroke-width="1.2"/>
          <!-- Etiquetas -->
          <line x1="218" y1="66" x2="248" y2="66" stroke="#111" stroke-width="0.9"/>
          <text x="252" y="70" font-family="Arial, sans-serif" font-size="12">fuente para pájaros</text>
          <line x1="186" y1="145" x2="216" y2="145" stroke="#111" stroke-width="0.9"/>
          <text x="220" y="149" font-family="Arial, sans-serif" font-size="12">pedestal</text>
        </svg>
      </div>

      <p>El interior de la fuente para pájaros tiene forma de cono de radio $r$, altura $h$ y longitud de la generatriz constante e igual a $50\\text{ cm}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> una ecuación en función de $r$ y $h$ que muestre esta información.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>Sea $V$ el volumen de la fuente para pájaros.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Muestre que</strong> $V = \\dfrac{2500\\pi h}{3} - \\dfrac{\\pi h^3}{3}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> $\\dfrac{\\mathrm{d}V}{\\mathrm{d}h}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Hyungmin quiere que su fuente para pájaros tenga un volumen máximo.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) Utilizando la respuesta que ha dado en el <strong>apartado (c)</strong>, <strong>halle</strong> el valor de $h$ para el cual $V$ es máximo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Halle</strong> el volumen máximo de la fuente para pájaros.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Para evitar que haya fugas, se aplica un material sellador a la superficie interior de la fuente para pájaros.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Halle</strong> el área de la superficie que tiene que cubrir el material sellador, sabiendo que la fuente para pájaros tiene el volumen máximo.</div>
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
