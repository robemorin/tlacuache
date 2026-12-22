import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.2. Regla del seno",
    titulo: "Regla del seno, área del techo, paneles y error porcentual",
    tipo: 1,
    puntos: 16,
    traza: "2019MAYStudiesSL02-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        La casa de Olivia consta de cuatro paredes verticales y un techo inclinado formado por dos rectángulos. La altura, $\\text{CD}$, desde el suelo hasta la base del techo es de $4.5\\text{ m}$.
      </p>
      <p>
        Los ángulos de la base del techo son $\\text{A}\\hat{\\text{B}}\\text{C} = 27^{\\circ}$ y $\\text{A}\\hat{\\text{C}}\\text{B} = 26^{\\circ}$.
      </p>

      <div class="diagrama-centro">
        <div class="nota-diagrama">diagrama no a escala</div>
        <svg width="620" height="235" viewBox="0 0 620 235" xmlns="http://www.w3.org/2000/svg" style="max-width:100%; height:auto; font-family: Arial, sans-serif; font-size: 12px;">
          <!-- Vista frontal (izquierda) -->
          <polygon points="45,80 125,40 205,80" fill="none" stroke="#111" stroke-width="1.5"/>
          <rect x="45" y="80" width="160" height="115" fill="none" stroke="#111" stroke-width="1.5"/>
          <line x1="45" y1="80" x2="205" y2="80" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <!-- Ventanas y puerta -->
          <rect x="62" y="110" width="36" height="34" fill="none" stroke="#111" stroke-width="1"/>
          <line x1="80" y1="110" x2="80" y2="144" stroke="#111" stroke-width="0.9"/>
          <line x1="62" y1="127" x2="98" y2="127" stroke="#111" stroke-width="0.9"/>
          <rect x="152" y="110" width="36" height="34" fill="none" stroke="#111" stroke-width="1"/>
          <line x1="170" y1="110" x2="170" y2="144" stroke="#111" stroke-width="0.9"/>
          <line x1="152" y1="127" x2="188" y2="127" stroke="#111" stroke-width="0.9"/>
          <rect x="110" y="152" width="30" height="43" fill="none" stroke="#111" stroke-width="1"/>
          <circle cx="133" cy="175" r="1.8" fill="#111"/>
          <!-- Arcos de ángulos -->
          <path d="M 74,80 A 29,29 0 0,0 71,67" fill="none" stroke="#111" stroke-width="1"/>
          <text x="76" y="76" font-size="11">$27^\\circ$</text>
          <path d="M 176,80 A 29,29 0 0,1 179,67" fill="none" stroke="#111" stroke-width="1"/>
          <text x="155" y="76" font-size="11">$26^\\circ$</text>
          <!-- Vértices vista frontal -->
          <text x="121" y="33" font-weight="bold">A</text>
          <text x="32" y="83" font-weight="bold">B</text>
          <text x="210" y="83" font-weight="bold">C</text>
          <text x="32" y="200" font-weight="bold">E</text>
          <text x="210" y="200" font-weight="bold">D</text>
          <!-- Cotas vista frontal -->
          <line x1="45" y1="210" x2="205" y2="210" stroke="#111" stroke-width="1"/>
          <text x="122" y="224">5</text>
          <line x1="223" y1="80" x2="223" y2="195" stroke="#111" stroke-width="1"/>
          <text x="228" y="142">4.5</text>

          <!-- Vista 3D (derecha) -->
          <!-- Pared lateral izquierda -->
          <polygon points="325,52 435,120 435,205 325,137" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Pared frontal -->
          <polygon points="435,120 565,98 565,183 435,205" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Techo -->
          <polygon points="325,52 385,18 495,86 435,120" fill="none" stroke="#111" stroke-width="1.5"/>
          <polygon points="385,18 450,30 565,98 495,86" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Triángulo frontal del techo -->
          <line x1="435" y1="120" x2="495" y2="86" stroke="#111" stroke-width="1.5"/>
          <line x1="495" y1="86" x2="565" y2="98" stroke="#111" stroke-width="1.5"/>
          <!-- Detalles simples de ventanas en 3D -->
          <polygon points="452,140 482,135 482,163 452,168" fill="none" stroke="#111" stroke-width="0.9"/>
          <polygon points="522,128 552,123 552,151 522,156" fill="none" stroke="#111" stroke-width="0.9"/>
          <polygon points="492,160 515,156 515,191 492,195" fill="none" stroke="#111" stroke-width="0.9"/>
          <!-- Vértices 3D -->
          <text x="380" y="13" font-weight="bold">F</text>
          <text x="493" y="81" font-weight="bold">A</text>
          <text x="422" y="123" font-weight="bold">B</text>
          <text x="570" y="100" font-weight="bold">C</text>
          <text x="570" y="188" font-weight="bold">D</text>
          <text x="423" y="212" font-weight="bold">E</text>
          <!-- Cotas 3D -->
          <line x1="312" y1="52" x2="312" y2="137" stroke="#111" stroke-width="1"/>
          <text x="290" y="98">4.5</text>
          <line x1="318" y1="148" x2="425" y2="214" stroke="#111" stroke-width="1"/>
          <text x="352" y="192">10</text>
          <line x1="438" y1="215" x2="568" y2="193" stroke="#111" stroke-width="1"/>
          <text x="502" y="217">5</text>
        </svg>
      </div>

      <p>La casa mide $10\\text{ m}$ de largo y $5\\text{ m}$ de ancho.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Halle</strong> la longitud $\\text{AB}$, dando su respuesta con <strong>cuatro cifras significativas</strong>.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>

      <p>La longitud $\\text{AC}$ es aproximadamente $2.84\\text{ m}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) <strong>Halle</strong> el área total de los dos rectángulos que forman el techo.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Olivia decide instalar paneles solares en el techo. Los paneles solares se colocan en ambos lados del techo.</p>

      <div class="diagrama-centro">
        <div class="nota-diagrama">diagrama no a escala</div>
        <svg width="340" height="215" viewBox="285 0 315 225" xmlns="http://www.w3.org/2000/svg" style="max-width:100%; height:auto; font-family: Arial, sans-serif; font-size: 12px;">
          <polygon points="325,52 435,120 435,205 325,137" fill="none" stroke="#111" stroke-width="1.5"/>
          <polygon points="435,120 565,98 565,183 435,205" fill="none" stroke="#111" stroke-width="1.5"/>
          <polygon points="325,52 385,18 495,86 435,120" fill="none" stroke="#111" stroke-width="1.5"/>
          <polygon points="385,18 450,30 565,98 495,86" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Paneles solares en el lado izquierdo del techo -->
          <polygon points="395,70 422,55 445,70 418,85" fill="#1e293b" stroke="#fff" stroke-width="1"/>
          <polygon points="420,86 447,71 470,86 443,101" fill="#1e293b" stroke="#fff" stroke-width="1"/>
          <!-- Panel solar en el lado derecho del techo -->
          <polygon points="498,74 522,78 548,94 524,90" fill="#1e293b" stroke="#fff" stroke-width="1"/>
          <!-- Etiqueta paneles -->
          <text x="360" y="50" font-size="11">paneles solares</text>
          <line x1="405" y1="53" x2="412" y2="66" stroke="#111" stroke-width="1"/>
          <!-- Vértices -->
          <text x="380" y="13" font-weight="bold">F</text>
          <text x="493" y="81" font-weight="bold">A</text>
          <text x="422" y="123" font-weight="bold">B</text>
          <text x="570" y="100" font-weight="bold">C</text>
          <text x="570" y="188" font-weight="bold">D</text>
          <text x="423" y="212" font-weight="bold">E</text>
          <!-- Cotas -->
          <line x1="312" y1="52" x2="312" y2="137" stroke="#111" stroke-width="1"/>
          <text x="290" y="98">4.5</text>
          <line x1="318" y1="148" x2="425" y2="214" stroke="#111" stroke-width="1"/>
          <text x="352" y="192">10</text>
          <line x1="438" y1="215" x2="568" y2="193" stroke="#111" stroke-width="1"/>
          <text x="502" y="217">5</text>
        </svg>
      </div>

      <p>
        Cada panel mide $1.6\\text{ m}$ de largo y $0.95\\text{ m}$ de ancho. Todos los paneles deben disponerse en filas uniformes, con <strong>el borde más corto</strong> de cada panel paralelo a $\\text{AB}$ o a $\\text{AC}$. Cada panel debe estar al menos a $0.3\\text{ m}$ del borde del techo y de la parte superior del techo, $\\text{AF}$.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) <strong>Halle</strong> el número máximo de paneles completos que se pueden instalar en todo el techo.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Olivia estima que los paneles solares cubrirán un área de $29\\text{ m}^2$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d) <strong>Halle</strong> el porcentaje de error en su estimación.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Olivia investiga disponer los paneles de manera que <strong>el borde más largo</strong> de cada panel sea paralelo a $\\text{AB}$ o a $\\text{AC}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (e) <strong>Indique</strong> si esta nueva disposición le permitirá a Olivia instalar más paneles solares en el techo. <strong>Justifique</strong> su respuesta.
        </div>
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
