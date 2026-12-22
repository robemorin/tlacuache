import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.3. Área bajo la curva",
    titulo: "Integral indefinida y área bajo parábola",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYMSL01-TZ2-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = 6x^2 - 3x$. El gráfico de $f$ se muestra en la siguiente figura.</p>

    <div class="figura-box">
      <svg width="260" height="190" viewBox="0 0 260 190" xmlns="http://www.w3.org/2000/svg">
        <!-- Ejes -->
        <line x1="35" y1="160" x2="235" y2="160" stroke="#111" stroke-width="1.3"/>
        <polyline points="228,155 235,160 228,165" fill="none" stroke="#111" stroke-width="1.3"/>
        <line x1="45" y1="175" x2="45" y2="15" stroke="#111" stroke-width="1.3"/>
        <polyline points="40,22 45,15 50,22" fill="none" stroke="#111" stroke-width="1.3"/>
        <!-- Parábola f(x) = 6x^2 - 3x; 0->(45,160), 0.25->(58,163), 0.5->(70,160), 1->(95,142), 2->(145,42) -->
        <path d="M 45,160 Q 58,168 70,160 Q 85,150 95,142 Q 120,105 145,42" fill="none" stroke="#111" stroke-width="1.6"/>
        <!-- Líneas en x=1 y x=2 -->
        <line x1="95" y1="142" x2="95" y2="160" stroke="#111" stroke-width="1"/>
        <line x1="145" y1="42" x2="145" y2="160" stroke="#111" stroke-width="1"/>
        <text x="30" y="20" font-family="Georgia, serif" font-style="italic" font-size="14">y</text>
        <text x="238" y="165" font-family="Georgia, serif" font-style="italic" font-size="14">x</text>
        <text x="32" y="172" font-family="Georgia, serif" font-size="12">0</text>
        <text x="91" y="176" font-family="Georgia, serif" font-size="12">1</text>
        <text x="141" y="176" font-family="Georgia, serif" font-size="12">2</text>
      </svg>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $\\displaystyle\\int (6x^2 - 3x)\\,\\mathrm{d}x$.</div>
      <div class="apartado-pts">[2]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el área de la región delimitada por el gráfico de $f$, el eje $x$ y las rectas $x = 1$ y $x = 2$.</div>
      <div class="apartado-pts">[4]</div>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="11" color="gray" alto="26"></tlacuache-renglon>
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
