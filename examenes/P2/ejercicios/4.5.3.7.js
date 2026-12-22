import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal, condicional y binomial en árboles",
    tipo: 1,
    puntos: 14,
    traza: "2014MAYMSL02-TZ2-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un bosque tiene un gran número de árboles altos. Las alturas de los árboles siguen una distribución normal, de media $53\\text{ metros}$ y desviación típica $8\\text{ metros}$. Los árboles se catalogan como árboles gigantes si miden más de $60\\text{ metros}$ de altura.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) Se elige al azar un árbol de este bosque.</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(i) <strong>Halle</strong> la probabilidad de que este árbol sea gigante.</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) Sabiendo que este árbol es gigante, <strong>halle</strong> la probabilidad de que mida más de $70\\text{ metros}$.</div>
      <div class="inciso-puntos">[6]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) Se eligen dos árboles al azar. <strong>Halle</strong> la probabilidad de que ambos sean gigantes.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(c) Se eligen $100$ árboles al azar.</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(i) <strong>Halle</strong> el número esperado de árboles gigantes que habrá en este grupo.</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) <strong>Halle</strong> la probabilidad de que en este grupo haya al menos $25$ árboles gigantes.</div>
      <div class="inciso-puntos">[6]</div>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) (i) Enfoque válido con $H \\sim \\text{N}(53, 8^2)$: $\\text{P}(H &gt; 60) = 0.190786\\dots \\implies 0.191$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 N2</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(ii) $\\text{P}(H &gt; 70) = 0.01679\\dots$; probabilidad condicionada $\\dfrac{\\text{P}(H &gt; 70)}{\\text{P}(H &gt; 60)} = \\dfrac{0.01679\\dots}{0.19078\\dots}$</span><span style="font-weight:700; white-space:nowrap;">(A1)(R1)(A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$0.0880209\\dots \\implies 0.0880$</span><span style="font-weight:700; white-space:nowrap;">A1 N3 [6]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Intento de elevar al cuadrado: $(0.190786\\dots)^2 = 0.0363996\\dots \\implies 0.0364$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) (i) $E(G) = 100(0.190786\\dots) \\implies 19.1$ (aceptar $[19.0, 19.1]$)</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 N2</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(ii) Reconocer distribución binomial $X \\sim \\text{B}(100, 0.190786\\dots)$; $\\text{P}(X \\ge 25) = 1 - \\text{P}(X \\le 24)$</span><span style="font-weight:700; white-space:nowrap;">(R1)(M1)(A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$0.0869002\\dots \\implies 0.0869$</span><span style="font-weight:700; white-space:nowrap;">A1 N2 [6]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
