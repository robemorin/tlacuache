import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Optimización del área superficial de un cilindro sin tapa",
    tipo: 1,
    puntos: 17,
    traza: "2016NOVStudiesSL02-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un contenedor de agua tiene forma de cilindro. La altura interna es igual a $h\\text{ cm}$ y el radio de la base interna es igual a $r\\text{ cm}$.</p>

      <div class="diagrama-centro">
        <svg width="310" height="190" viewBox="0 0 310 190" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="cylTop" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#333"/>
              <stop offset="50%" stop-color="#f8fafc"/>
              <stop offset="100%" stop-color="#333"/>
            </linearGradient>
          </defs>
          <!-- Cara superior (abierta) -->
          <ellipse cx="135" cy="36" rx="85" ry="22" fill="url(#cylTop)" stroke="#111" stroke-width="1.4"/>
          <!-- Lados verticales -->
          <line x1="50" y1="36" x2="50" y2="152" stroke="#111" stroke-width="1.4"/>
          <line x1="220" y1="36" x2="220" y2="152" stroke="#111" stroke-width="1.4"/>
          <!-- Base inferior (mitad frontal continua, trasera punteada) -->
          <path d="M 50,152 A 85,22 0 0,0 220,152" fill="none" stroke="#111" stroke-width="1.4"/>
          <path d="M 50,152 A 85,22 0 0,1 220,152" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="6,5"/>
          <!-- Cota del radio r cm -->
          <line x1="135" y1="152" x2="162" y2="152" stroke="#111" stroke-width="1.1"/>
          <polyline points="142,148 135,152 142,156" fill="none" stroke="#111" stroke-width="1.1"/>
          <text x="166" y="156" font-family="Georgia, serif" font-size="13"><tspan font-style="italic">r</tspan> cm</text>
          <line x1="198" y1="152" x2="218" y2="152" stroke="#111" stroke-width="1.1"/>
          <polyline points="211,148 218,152 211,156" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Cota de la altura h cm -->
          <line x1="242" y1="38" x2="242" y2="82" stroke="#111" stroke-width="1.1"/>
          <polyline points="238,45 242,38 246,45" fill="none" stroke="#111" stroke-width="1.1"/>
          <text x="232" y="99" font-family="Georgia, serif" font-size="13"><tspan font-style="italic">h</tspan> cm</text>
          <line x1="242" y1="108" x2="242" y2="150" stroke="#111" stroke-width="1.1"/>
          <polyline points="238,143 242,150 246,143" fill="none" stroke="#111" stroke-width="1.1"/>
        </svg>
      </div>

      <p>El contenedor de agua no tiene tapa. Las superficies internas del contenedor se van a recubrir con un material impermeabilizante.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> una fórmula que permita calcular el área $A$, de la superficie que se va a recubrir.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>El volumen del contenedor de agua es igual a $0.5\\text{ m}^3$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Exprese</strong> este volumen en $\\text{cm}^3$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong>, en función de $r$ y de $h$, una ecuación que permita calcular el volumen de este contenedor de agua.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Muestre que</strong> $A = \\pi r^2 + \\dfrac{1\\,000\\,000}{r}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>El contenedor de agua está diseñado de modo tal que se minimice el área que se ha de recubrir.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Halle</strong> $\\dfrac{\\mathrm{d}A}{\\mathrm{d}r}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) Utilizando la respuesta obtenida en el apartado (e), <strong>halle</strong> el valor de $r$ que minimiza $A$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) <strong>Halle</strong> el valor de esta área mínima.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Con una lata de material impermeabilizante se puede recubrir una superficie de $2000\\text{ cm}^2$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(h) <strong>Halle</strong> el número mínimo de latas de material impermeabilizante con el que se puede recubrir todo el área calculada en el apartado (g).</div>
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
