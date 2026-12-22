import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.2. Regla del seno",
    titulo: "Regla del seno y ángulo de depresión desde un globo",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYStudiesSL01-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Dos puntos fijos, $\\text{A}$ y $\\text{B}$, están separados $40\\text{ m}$ sobre un terreno horizontal. Dos cuerdas rectas, $\\text{AP}$ y $\\text{BP}$, están atadas al mismo punto $\\text{P}$ en la base de un globo aerostático que se encuentra verticalmente sobre la línea $\\text{AB}$. La longitud de $\\text{BP}$ es $30\\text{ m}$ y el ángulo $\\text{BAP}$ es $48^\\circ$.</p>

      <div class="diagrama-centro">
        <div class="nota-escala">el diagrama no está a escala</div>
        <svg width="420" height="270" viewBox="0 0 420 270" xmlns="http://www.w3.org/2000/svg" style="border: 1px solid #cbd5e1; background: #fff;">
          <!-- Globo aerostático simplificado -->
          <ellipse cx="215" cy="48" rx="28" ry="32" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/>
          <path d="M 215,16 C 202,26 202,68 215,80" fill="none" stroke="#475569" stroke-width="1"/>
          <path d="M 215,16 C 228,26 228,68 215,80" fill="none" stroke="#475569" stroke-width="1"/>
          <rect x="208" y="80" width="14" height="10" fill="#cbd5e1" stroke="#111" stroke-width="1.2"/>
          <line x1="210" y1="77" x2="210" y2="80" stroke="#111" stroke-width="1"/>
          <line x1="220" y1="77" x2="220" y2="80" stroke="#111" stroke-width="1"/>
          <!-- Triángulo APB -->
          <polygon points="85,235 335,235 215,90" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Arco ángulo 48° en A -->
          <path d="M 122,235 A 37,37 0 0 0 109,206" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Etiquetas -->
          <text x="68" y="242" font-family="Georgia, serif" font-size="15">A</text>
          <text x="342" y="242" font-family="Georgia, serif" font-size="15">B</text>
          <text x="210" y="108" font-family="Georgia, serif" font-size="15">P</text>
          <text x="115" y="226" font-family="Georgia, serif" font-size="13">48°</text>
          <text x="205" y="255" font-family="Georgia, serif" font-size="14">40</text>
          <text x="285" y="162" font-family="Georgia, serif" font-size="14">30</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) En el diagrama, <strong>dibuje</strong> y <strong>etiquete</strong> con una $x$ el ángulo de depresión de $\\text{B}$ desde $\\text{P}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>El ángulo $\\text{APB}$ es agudo.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la medida del ángulo $\\text{APB}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la medida del ángulo de depresión de $\\text{B}$ desde $\\text{P}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
        <tlacuache-renglon n="18" color="gray" alto="28"></tlacuache-renglon>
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
