import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Volumen de cilindro con semiesfera y optimización de capacidad",
    tipo: 1,
    puntos: 16,
    traza: "2018MAYStudiesSL02-TZ1-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un fabricante hace basureros con forma de cilindro y una parte superior semiesférica. El basurero tiene una altura de $70\\text{ cm}$. El radio de la base tanto del cilindro como de la semiesfera superior es de $20\\text{ cm}$.</p>

      <div class="diagrama-centro">
        <div class="sin-escala">diagrama sin escala</div>
        <svg width="240" height="190" viewBox="0 0 240 190" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="13">
          <!-- Semiesfera superior: centro (110, 55), radio 45 -->
          <path d="M 65 55 A 45 45 0 0 1 155 55" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Elipse unión -->
          <path d="M 65 55 A 45 10 0 0 0 155 55" fill="none" stroke="#111" stroke-width="1.2"/>
          <path d="M 65 55 A 45 10 0 0 1 155 55" fill="none" stroke="#111" stroke-width="1" stroke-dasharray="4,4"/>
          <!-- Abertura BASURA -->
          <rect x="82" y="22" width="56" height="18" fill="#fff" stroke="#111" stroke-width="1.1"/>
          <text x="110" y="35" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5">BASURA</text>
          <!-- Lados cilindro -->
          <line x1="65" y1="55" x2="65" y2="168" stroke="#111" stroke-width="1.5"/>
          <line x1="155" y1="55" x2="155" y2="168" stroke="#111" stroke-width="1.5"/>
          <!-- Base inferior -->
          <path d="M 65 168 A 45 10 0 0 0 155 168" fill="none" stroke="#111" stroke-width="1.5"/>
          <path d="M 65 168 A 45 10 0 0 1 155 168" fill="none" stroke="#111" stroke-width="1" stroke-dasharray="4,4"/>
          <!-- Radio 20 -->
          <line x1="65" y1="168" x2="110" y2="168" stroke="#111" stroke-width="1.1"/>
          <polygon points="65,168 72,165 72,171" fill="#111"/>
          <polygon points="110,168 103,165 103,171" fill="#111"/>
          <text x="88" y="163" text-anchor="middle" font-size="12">20</text>
          <!-- Altura 70 -->
          <line x1="175" y1="10" x2="175" y2="172" stroke="#111" stroke-width="1.1"/>
          <polygon points="175,10 172,17 178,17" fill="#111"/>
          <polygon points="175,172 172,165 178,165" fill="#111"/>
          <text x="184" y="96">70</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la altura del cilindro.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el volumen total del basurero.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>Se le pide a un diseñador que produzca un nuevo basurero.<br>
      El nuevo basurero también tendrá forma de cilindro con una parte superior semiesférica.<br>
      Este basurero tendrá una altura de $H\\text{ cm}$ y un radio de la base de $r\\text{ cm}$.</p>

      <div class="diagrama-centro">
        <div class="sin-escala">diagrama sin escala</div>
        <svg width="240" height="190" viewBox="0 0 240 190" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="13">
          <path d="M 65 55 A 45 45 0 0 1 155 55" fill="none" stroke="#111" stroke-width="1.5"/>
          <path d="M 65 55 A 45 10 0 0 0 155 55" fill="none" stroke="#111" stroke-width="1.2"/>
          <path d="M 65 55 A 45 10 0 0 1 155 55" fill="none" stroke="#111" stroke-width="1" stroke-dasharray="4,4"/>
          <rect x="82" y="22" width="56" height="18" fill="#fff" stroke="#111" stroke-width="1.1"/>
          <text x="110" y="35" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5">BASURA</text>
          <line x1="65" y1="55" x2="65" y2="168" stroke="#111" stroke-width="1.5"/>
          <line x1="155" y1="55" x2="155" y2="168" stroke="#111" stroke-width="1.5"/>
          <path d="M 65 168 A 45 10 0 0 0 155 168" fill="none" stroke="#111" stroke-width="1.5"/>
          <path d="M 65 168 A 45 10 0 0 1 155 168" fill="none" stroke="#111" stroke-width="1" stroke-dasharray="4,4"/>
          <line x1="65" y1="168" x2="110" y2="168" stroke="#111" stroke-width="1.1"/>
          <polygon points="65,168 72,165 72,171" fill="#111"/>
          <polygon points="110,168 103,165 103,171" fill="#111"/>
          <text x="88" y="163" text-anchor="middle" font-style="italic">r</text>
          <line x1="175" y1="10" x2="175" y2="172" stroke="#111" stroke-width="1.1"/>
          <polygon points="175,10 172,17 178,17" fill="#111"/>
          <polygon points="175,172 172,165 178,165" fill="#111"/>
          <text x="184" y="96" font-style="italic">H</text>
        </svg>
      </div>

      <p>Existe una restricción de diseño tal que $H + 2r = 110\\text{ cm}$.<br>
      El diseñador debe maximizar el volumen del basurero.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la altura del <strong>cilindro</strong>, $h$, del nuevo basurero, en función de $r$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Muestre que</strong> el volumen, $V\\text{ cm}^3$, del nuevo basurero viene dado por
          $$V = 110\\pi r^2 - \\frac{7}{3}\\pi r^3.$$
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) Utilizando su calculadora de pantalla gráfica, <strong>halle</strong> el valor de $r$ que maximiza el valor de $V$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>El diseñador afirma que el nuevo basurero tiene una capacidad que es al menos un $40\\%$ mayor que la capacidad del basurero original.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Indique</strong> si la afirmación del diseñador es correcta. <strong>Justifique</strong> su respuesta.</div>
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
