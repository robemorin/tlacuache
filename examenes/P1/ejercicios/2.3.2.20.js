import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Parábolas: vértice, simetría, traslación e intersección",
    tipo: 1,
    puntos: 16,
    traza: "2015NOVMSL01-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner" style="margin-top:0;">SECCIÓN B</div>
    <p class="seccion-instruccion"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en el cuadernillo de respuestas provisto. Empiece una página nueva para cada respuesta.</p>

    <p>La siguiente figura muestra una parte del gráfico de la función cuadrática $f$.</p>

    <div class="figura">
      <svg width="340" height="215" viewBox="0 0 340 215" xmlns="http://www.w3.org/2000/svg">
        <!-- Ejes: origen en (130, 95) -->
        <line x1="35" y1="95" x2="310" y2="95" stroke="#111" stroke-width="1.2"/>
        <polygon points="310,95 302,91 302,99" fill="#111"/>
        <text x="314" y="100" font-family="Georgia, serif" font-style="italic" font-size="13">x</text>

        <line x1="130" y1="205" x2="130" y2="18" stroke="#111" stroke-width="1.2"/>
        <polygon points="130,18 126,26 134,26" fill="#111"/>
        <text x="118" y="22" font-family="Georgia, serif" font-style="italic" font-size="13">y</text>

        <!-- Parábola f(x) = (x-1)^2 - 9: vértice (1,-9)->(158,185), corte y (0,-8)->(130,175), raíces (-2,0)->(74,95), (4,0)->(242,95) -->
        <path d="M 46 25 Q 158 345, 270 25" fill="none" stroke="#111" stroke-width="1.5"/>
        <text x="95" y="182" font-family="Georgia, serif" font-size="12">(0, <tspan font-style="italic">c</tspan>)</text>
        <text x="142" y="203" font-family="Georgia, serif" font-size="12">(1, −9)</text>
      </svg>
    </div>

    <p>El vértice está situado en $(1, -9)$, y el gráfico corta al eje $y$ en el punto $(0, c)$.</p>
    <p>La función se puede escribir de la forma $f(x) = (x - h)^2 + k$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; <strong>Escriba</strong> el valor de $h$ y el de $k$.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; <strong>Halle</strong> el valor de $c$.</div>
      <div class="inciso-puntos">[2]</div>
    </div>

    <p>Sea $g(x) = -(x - 3)^2 + 1$. El gráfico de $g$ se obtiene realizando una simetría del gráfico de $f$ respecto al eje $x$, seguida de la traslación $\\begin{pmatrix} p \\\\ q \\end{pmatrix}$.</p>

    <div class="inciso">
      <div class="inciso-texto">(c) &nbsp; <strong>Halle</strong> el valor de $p$ y el de $q$.</div>
      <div class="inciso-puntos">[5]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(d) &nbsp; <strong>Halle</strong> la coordenada $x$ de los puntos de intersección de los gráficos de $f$ y $g$.</div>
      <div class="inciso-puntos">[7]</div>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $h = 1$, $k = -9$</span><span style="font-weight:700; white-space:nowrap;">A1 A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $c = f(0) = (0 - 1)^2 - 9 = -8$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Simetría respecto al eje $x$: vértice pasa a $(1, 9)$; traslación a $(3, 1)$: $p = 2$, $q = -8$</span><span style="font-weight:700; white-space:nowrap;">A1 (M1) A1 (M1) A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(d) Igualar $(x - 1)^2 - 9 = -(x - 3)^2 + 1 \\Rightarrow x^2 - 2x - 8 = -x^2 + 6x - 8 \\Rightarrow 2x^2 - 8x = 0$</span><span style="font-weight:700; white-space:nowrap;">M1 (A1) (A1) (A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$2x(x - 4) = 0 \\Rightarrow x = 0$, $x = 4$</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 A1 [Total: 16]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
