import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de árbol y probabilidad sin reposición",
    tipo: 1,
    puntos: 6,
    traza: "2015MAYMSL01-TZ2-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una bolsa contiene ocho canicas. Tres canicas son rojas y cinco son azules. Se extraen dos canicas de la bolsa sin reposición.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Escriba</strong> la probabilidad de que la primera canica extraída sea roja.</div>
      <div class="inciso-puntos">[1]</div>
    </div>
    <div class="respuesta-espacio">
      <tlacuache-renglon n="2" color="gray" alto="26"></tlacuache-renglon>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Complete</strong> el siguiente diagrama de árbol.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
    <div class="figura">
      <svg width="380" height="215" viewBox="0 0 380 215" xmlns="http://www.w3.org/2000/svg" style="max-width:100%; border:1px solid #cbd5e1;">
        <text x="65" y="22" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold">Primera canica</text>
        <text x="215" y="22" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold">Segunda canica</text>
        <!-- Primera etapa -->
        <line x1="45" y1="120" x2="125" y2="80" stroke="#111" stroke-width="1.3"/>
        <line x1="45" y1="120" x2="125" y2="160" stroke="#111" stroke-width="1.3"/>
        <text x="132" y="84" font-family="Arial, sans-serif" font-size="11.5">Roja</text>
        <text x="132" y="164" font-family="Arial, sans-serif" font-size="11.5">Azul</text>
        <!-- Líneas en blanco y fracciones dadas -->
        <line x1="62" y1="88" x2="90" y2="88" stroke="#111" stroke-width="1"/>
        <text x="72" y="162" font-family="Georgia, serif" font-size="13">5/8</text>
        <!-- Segunda etapa desde Roja -->
        <line x1="175" y1="78" x2="265" y2="48" stroke="#111" stroke-width="1.3"/>
        <line x1="175" y1="78" x2="265" y2="108" stroke="#111" stroke-width="1.3"/>
        <text x="272" y="52" font-family="Arial, sans-serif" font-size="11.5">Roja</text>
        <text x="272" y="112" font-family="Arial, sans-serif" font-size="11.5">Azul</text>
        <line x1="205" y1="53" x2="233" y2="53" stroke="#111" stroke-width="1"/>
        <line x1="205" y1="108" x2="233" y2="108" stroke="#111" stroke-width="1"/>
        <!-- Segunda etapa desde Azul -->
        <line x1="175" y1="162" x2="265" y2="132" stroke="#111" stroke-width="1.3"/>
        <line x1="175" y1="162" x2="265" y2="192" stroke="#111" stroke-width="1.3"/>
        <text x="272" y="136" font-family="Arial, sans-serif" font-size="11.5">Roja</text>
        <text x="272" y="196" font-family="Arial, sans-serif" font-size="11.5">Azul</text>
        <line x1="205" y1="138" x2="233" y2="138" stroke="#111" stroke-width="1"/>
        <text x="210" y="196" font-family="Georgia, serif" font-size="13">4/7</text>
      </svg>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(c) <strong>Halle</strong> la probabilidad de que ambas canicas sean azules.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="respuesta-espacio">
      <tlacuache-renglon n="4" color="gray" alto="26"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $\\dfrac{3}{8}$</span><span style="font-weight:700; white-space:nowrap;">A1 N1 [1]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Primera canica Roja: $\\frac{3}{8}$; Segunda canica tras Roja: $\\frac{2}{7}$ (Roja), $\\frac{5}{7}$ (Azul); Segunda canica tras Azul: $\\frac{3}{7}$ (Roja)</span><span style="font-weight:700; white-space:nowrap;">A1A1A1 N3 [3]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) $\\dfrac{5}{8} \\times \\dfrac{4}{7} = \\dfrac{20}{56} = \\dfrac{5}{14}$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 N2 [2]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
