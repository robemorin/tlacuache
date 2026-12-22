import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Optimización de costo de contenedor semicilíndrico",
    tipo: 1,
    puntos: 17,
    traza: "2023MAYAISL02-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Se va a construir un contenedor grande cerrado, con forma de semicilindro y tapa rectangular, con un volumen de $0.8\\text{ m}^3$. El contenedor tiene una longitud de $l$ metros y un radio de $r$ metros.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">el diagrama no está dibujado a escala</div>
        <svg width="380" height="190" viewBox="0 0 380 190" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="14">
          <defs>
            <linearGradient id="cylGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style="stop-color:#555;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#222;stop-opacity:1" />
            </linearGradient>
          </defs>
          <!-- Cuerpo curvo trasero/inferior -->
          <path d="M 190,100 L 310,45 A 65,65 0 0,1 265,125 L 155,172 Z" fill="url(#cylGrad)" stroke="#111" stroke-width="1.2"/>
          <!-- Tapa rectangular -->
          <polygon points="50,90 175,35 310,45 190,100" fill="#b0b5bc" stroke="#111" stroke-width="1.5"/>
          <!-- Cara semicircular frontal -->
          <path d="M 50,90 L 190,100 A 70,70 0 0,1 50,90 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <!-- Flecha longitud l -->
          <line x1="45" y1="80" x2="168" y2="26" stroke="#111" stroke-width="1.1"/>
          <polygon points="45,80 53,73 55,78" fill="#111"/>
          <polygon points="168,26 160,33 158,28" fill="#111"/>
          <text x="95" y="45" font-style="italic" fill="#111">l</text>
          <!-- Flecha radio r (mitad de la arista superior trasera) -->
          <line x1="242" y1="30" x2="310" y2="35" stroke="#111" stroke-width="1.1"/>
          <polygon points="242,30 250,27 250,33" fill="#111"/>
          <polygon points="310,35 302,32 302,38" fill="#111"/>
          <text x="275" y="25" font-style="italic" fill="#111">r</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> una expresión exacta para $l$ en función de $r$ y $\\pi$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>El contenedor se construirá utilizando dos materiales diferentes. El material tanto para la superficie curva como para la tapa rectangular del contenedor cuesta $\\$4.40$ por metro cuadrado. El material para los extremos semicirculares del contenedor cuesta $\\$p$ por metro cuadrado.</p>
      <p>El costo, $C$, de los materiales para construir el contenedor puede escribirse en función de $r$ y $p$ (donde $p > 0$ y $r > 0$).</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Muestre que</strong> $C = 7.04r^{-1} + \\dfrac{14.08}{\\pi}r^{-1} + p\\pi r^2$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> $\\dfrac{\\text{d}C}{\\text{d}r}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>El costo de los materiales para construir el contenedor se minimiza cuando el radio del contenedor, $r$, es de $0.7\\text{ m}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> el valor de $p$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>En total, se construirán $350$ contenedores a este costo mínimo.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Calcule</strong> el costo de los materiales, redondeado al dólar más cercano, para construir los $350$ contenedores.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Los materiales para construir los contenedores pueden comprarse con un descuento según la información de la siguiente tabla.</p>

      <table class="ib-table">
        <tr>
          <th>Costo de materiales ($\\$C$)<br>antes del descuento</th>
          <th>Descuento aplicado<br>a todo el pedido</th>
        </tr>
        <tr>
          <td>$1000 \\le C < 2500$</td>
          <td>$1\\%$</td>
        </tr>
        <tr>
          <td>$2500 \\le C < 5000$</td>
          <td>$4\\%$</td>
        </tr>
        <tr>
          <td>$5000 \\le C < 10\\,000$</td>
          <td>$8\\%$</td>
        </tr>
        <tr>
          <td>$C \\ge 10\\,000$</td>
          <td>$10\\%$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Determine</strong> el costo de los materiales para los $350$ contenedores después de aplicar el descuento.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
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
