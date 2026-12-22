import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal, condicional y binomial en clavos",
    tipo: 1,
    puntos: 16,
    traza: "2015MAYMSL02-TZ2-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una máquina fabrica una gran cantidad de clavos. La longitud, $L\\text{ mm}$, de un clavo sigue una distribución normal, donde $L \\sim \\text{N}(50, \\sigma^2)$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; <strong>Halle</strong> $P(50 - \\sigma &lt; L &lt; 50 + 2\\sigma)$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; La probabilidad de que la longitud de un clavo sea menor que $53.92\\text{ mm}$ es $0.975$. <strong>Muestre que</strong> $\\sigma = 2.00$ (aproximado a tres cifras significativas).</div>
      <div class="inciso-puntos">[2]</div>
    </div>

    <p>Todos los clavos con una longitud de al menos $t\\text{ mm}$ se clasifican como clavos grandes.</p>

    <div class="inciso">
      <div class="inciso-texto">(c) &nbsp; Se elige un clavo al azar. La probabilidad de que sea un clavo grande es $0.75$. <strong>Halle</strong> el valor de $t$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(d) &nbsp; (i) &nbsp; Se elige un clavo al azar entre los clavos grandes. <strong>Halle</strong> la probabilidad de que la longitud de este clavo sea menor que $50.1\\text{ mm}$.</div>
      <div class="inciso-puntos"></div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) &nbsp; Se eligen diez clavos al azar entre los clavos grandes. <strong>Halle</strong> la probabilidad de que al menos dos clavos tengan una longitud menor que $50.1\\text{ mm}$.</div>
      <div class="inciso-puntos">[8]</div>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) Estandarizar: $P(-1 &lt; Z &lt; 2) = 0.818594 \\Rightarrow 0.819$</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $z = 1.95996$; $\\frac{53.92 - 50}{\\sigma} = 1.95996 \\Rightarrow \\sigma = 2.00004 \\Rightarrow \\sigma = 2.00$</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 AG</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) $P(L &gt; t) = 0.75 \\Rightarrow P(L &lt; t) = 0.25 \\Rightarrow t = 48.6510 \\Rightarrow t = 48.7$</span><span style="font-weight:700; white-space:nowrap;">M1 A2</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(d)(i) Probabilidad condicional: $\\frac{P(48.651 &lt; L &lt; 50.1)}{P(L &gt; 48.651)} = \\frac{0.269942}{0.75} = 0.359923 \\Rightarrow 0.360$</span><span style="font-weight:700; white-space:nowrap;">(A1) R1 (A1) A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(d)(ii) $X \\sim \\text{B}(10, 0.359923)$; $P(X \\ge 2) = 1 - P(X \\le 1) = 0.923741 \\Rightarrow 0.924$</span><span style="font-weight:700; white-space:nowrap;">(A1) (M1) (M1) A1 [Total: 16]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
