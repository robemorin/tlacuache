import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Optimización de volumen de altavoz cilíndrico-esférico",
    tipo: 1,
    puntos: 16,
    traza: "2019NOVStudiesSL02-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La empresa Maxwell Ohm Company está diseñando un altavoz Bluetooth portátil. El altavoz tiene forma de cilindro con una semiesfera en cada uno de los extremos del cilindro.</p>
      <p>En la siguiente figura se muestran las dimensiones del altavoz en centímetros; $r$ es el radio de la semiesfera y $l$ es la longitud del cilindro, siendo $r > 0$ y $l \\ge 0$.</p>

      <div class="diagrama-centro">
        <svg width="380" height="135" viewBox="0 0 380 135" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr6s" markerWidth="7" markerHeight="7" refX="1" refY="3.5" orient="auto">
              <path d="M6,1 L1,3.5 L6,6" fill="none" stroke="#111" stroke-width="1.2"/>
            </marker>
            <marker id="arr6e" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M1,1 L6,3.5 L1,6" fill="none" stroke="#111" stroke-width="1.2"/>
            </marker>
          </defs>
          <!-- Cota l -->
          <line x1="90" y1="22" x2="290" y2="22" stroke="#111" stroke-width="1.1" marker-start="url(#arr6s)" marker-end="url(#arr6e)"/>
          <text x="187" y="16" font-family="Georgia, serif" font-style="italic" font-size="14">l</text>
          <!-- Cápsula: cilindro de x=90 a x=290, y=35 a y=115 (radio r=40) -->
          <path d="M 90,35 L 290,35 A 40,40 0 0,1 290,115 L 90,115 A 40,40 0 0,1 90,35 Z" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Líneas punteadas verticales separando las semiesferas -->
          <line x1="90" y1="30" x2="90" y2="122" stroke="#111" stroke-width="1" stroke-dasharray="5,4"/>
          <line x1="290" y1="30" x2="290" y2="122" stroke="#111" stroke-width="1" stroke-dasharray="5,4"/>
          <!-- Radio r en la semiesfera izquierda -->
          <line x1="90" y1="75" x2="62" y2="47" stroke="#111" stroke-width="1.2" marker-start="url(#arr6s)" marker-end="url(#arr6e)"/>
          <text x="77" y="57" font-family="Georgia, serif" font-style="italic" font-size="13">r</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> una expresión para $V$, el volumen del altavoz en $\\text{cm}^3$, en función de $r$, $l$ y $\\pi$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>La empresa Maxwell Ohm Company ha decidido que el altavoz tendrá una superficie de $300\\text{ cm}^2$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> una ecuación que permita calcular la superficie del altavoz en función de $r$, $l$ y $\\pi$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Teniendo en cuenta que el diseño ha de cumplir que $l = \\dfrac{150 - 2\\pi r^2}{\\pi r}$, <strong>muestre que</strong> $V = 150r - \\dfrac{2\\pi r^3}{3}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> $\\dfrac{\\mathrm{d}V}{\\mathrm{d}r}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>La calidad de sonido del altavoz mejora a medida que $V$ aumenta.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) Utilizando la respuesta que dio en el apartado (d), <strong>muestre que</strong> $V$ es máximo cuando $r$ es igual a $\\sqrt{\\dfrac{75}{\\pi}}\\text{ cm}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Halle</strong> la longitud del <strong>cilindro</strong> para la cual $V$ es máximo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) <strong>Calcule</strong> el valor máximo de $V$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(h) <strong>Utilice</strong> la respuesta que dio en el apartado (f) para identificar la forma del altavoz con la que se obtiene la mejor calidad de sonido.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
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
