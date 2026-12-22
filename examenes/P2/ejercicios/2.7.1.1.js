import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.7. Modelos cúbicos y de potencia",
    seccion: "2.7.1. Modelos cúbicos y de variación",
    titulo: "Mínimo local y traslación vertical de función cúbica",
    tipo: 1,
    puntos: 7,
    traza: "2015MAYMSL02-TZ1-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama muestra parte del gráfico de $f(x) = -2x^3 + 5.1x^2 + 3.6x - 0.4$.</p>

    <div class="figura">
      <svg width="340" height="230" viewBox="0 0 340 230" xmlns="http://www.w3.org/2000/svg">
        <!-- Eje x -->
        <line x1="30" y1="165" x2="310" y2="165" stroke="#111" stroke-width="1.2"/>
        <polygon points="310,165 302,161 302,169" fill="#111"/>
        <text x="315" y="170" font-family="Georgia, serif" font-style="italic" font-size="14">x</text>
        <!-- Eje y -->
        <line x1="155" y1="215" x2="155" y2="18" stroke="#111" stroke-width="1.2"/>
        <polygon points="155,18 151,26 159,26" fill="#111"/>
        <text x="142" y="22" font-family="Georgia, serif" font-style="italic" font-size="14">y</text>
        <!-- Curva cúbica f(x) = -2x^3 + 5.1x^2 + 3.6x - 0.4 (escala visual: x=0->155, 1u=30px; y=0->165, 1u=8.5px) -->
        <!-- x=-1.1 -> (122, 118), min local (-0.3,-0.967)->(146,173), y(0)=-0.4->(155,168), max local (2,11.2)->(215,70), x=3.15->(250,165), x=3.35->(256,215) -->
        <path d="M 118 35 C 128 115, 138 173, 146 173 C 156 173, 185 70, 215 70 C 236 70, 246 140, 256 215"
              fill="none" stroke="#111" stroke-width="1.6"/>
      </svg>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; <strong>Halle</strong> las coordenadas del punto mínimo local.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; El gráfico de $f$ se traslada al gráfico de $g$ mediante el vector $\\begin{pmatrix} 0 \\\\ k \\end{pmatrix}$. <strong>Halle</strong> todos los valores de $k$ para los cuales $g(x) = 0$ tiene exactamente una solución.</div>
      <div class="inciso-puntos">[5]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $(-0.3, -0.967)$ (ambos valores exactos)</span><span style="font-weight:700; white-space:nowrap;">A1 A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Ordenada del máximo local: $y = 11.2$; cambiar de signo $y = 0.967$, $y = -11.2$</span><span style="font-weight:700; white-space:nowrap;">(A1) (M1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Reconocer que el conjunto solución consta de dos intervalos: $k &lt; -11.2$, $k &gt; 0.967$</span><span style="font-weight:700; white-space:nowrap;">R1 A1 A1 [Total: 7]</span></div>
    </div>

    <div class="ms-seccion">SECCIÓN B
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
