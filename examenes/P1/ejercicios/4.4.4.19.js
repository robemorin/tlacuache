import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de árbol y probabilidad condicionada en tenis",
    tipo: 1,
    puntos: 14,
    traza: "2014MAYMSL01-TZ1-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Bill y Andrea juegan dos partidos de tenis. La probabilidad de que Bill gane el primer partido es $\\dfrac{4}{5}$.<br>
      Si Bill gana el primer partido, la probabilidad de que gane el segundo partido es $\\dfrac{5}{6}$.<br>
      Si Bill pierde el primer partido, la probabilidad de que gane el segundo partido es $\\dfrac{2}{3}$.</p>
      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Copie</strong> y complete el siguiente diagrama de árbol.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="figura">
        <svg width="420" height="220" viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 12px;">
          <text x="85" y="38">Primer partido</text>
          <text x="240" y="18">Segundo partido</text>
          <!-- First branch -->
          <line x1="30" y1="115" x2="120" y2="75" stroke="#111" stroke-width="1.2"/>
          <line x1="30" y1="115" x2="120" y2="155" stroke="#111" stroke-width="1.2"/>
          <text x="68" y="80">4</text>
          <line x1="65" y1="84" x2="77" y2="84" stroke="#111" stroke-width="1"/>
          <text x="68" y="96">5</text>
          <text x="65" y="152">—</text>
          <text x="126" y="79">Gana Bill</text>
          <text x="126" y="159">Gana Andrea</text>
          <!-- Second branch top -->
          <line x1="190" y1="75" x2="290" y2="40" stroke="#111" stroke-width="1.2"/>
          <line x1="190" y1="75" x2="290" y2="105" stroke="#111" stroke-width="1.2"/>
          <text x="235" y="42">5</text>
          <line x1="232" y1="46" x2="244" y2="46" stroke="#111" stroke-width="1"/>
          <text x="235" y="58">6</text>
          <text x="235" y="96">1</text>
          <line x1="232" y1="100" x2="244" y2="100" stroke="#111" stroke-width="1"/>
          <text x="235" y="112">6</text>
          <text x="296" y="44">Gana Bill</text>
          <text x="296" y="109">Gana Andrea</text>
          <!-- Second branch bottom -->
          <line x1="205" y1="155" x2="290" y2="130" stroke="#111" stroke-width="1.2"/>
          <line x1="205" y1="155" x2="290" y2="195" stroke="#111" stroke-width="1.2"/>
          <text x="240" y="136">—</text>
          <text x="240" y="190">—</text>
          <text x="296" y="134">Gana Bill</text>
          <text x="296" y="199">Gana Andrea</text>
        </svg>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> la probabilidad de que Bill gane el primer partido y Andrea gane el segundo partido.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) <strong>Halle</strong> la probabilidad de que Bill gane al menos un partido.</div>
        <div class="inciso-puntos">[4]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(d) Sabiendo que Bill gana al menos un partido, <strong>halle</strong> la probabilidad de que gane ambos partidos.</div>
        <div class="inciso-puntos">[5]</div>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) En el primer partido (Gana Andrea): $\\dfrac{1}{5}$. En el segundo partido (si gana Andrea): $\\dfrac{2}{3}$ (Gana Bill) y $\\dfrac{1}{3}$ (Gana Andrea).</span><span style="font-weight:700; white-space:nowrap;">A1 A1 A1 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $\\dfrac{4}{5} \\times \\dfrac{1}{6} = \\dfrac{4}{30} = \\dfrac{2}{15}$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) $\\text{P}(\\text{al menos uno}) = 1 - \\text{P}(\\text{Andrea gana ambos}) = 1 - \\dfrac{1}{5} \\times \\dfrac{1}{3} = 1 - \\dfrac{1}{15} = \\dfrac{14}{15}$</span><span style="font-weight:700; white-space:nowrap;">(R1) (A1) (M1) A1 [4]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(d) $\\text{P}(\\text{gana ambos} \\mid \\text{al menos uno}) = \\dfrac{\\frac{4}{5} \\times \\frac{5}{6}}{\\frac{14}{15}} = \\dfrac{\\frac{2}{3}}{\\frac{14}{15}} = \\dfrac{5}{7}$</span><span style="font-weight:700; white-space:nowrap;">A1 (R1) (A2) A1 [5]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
