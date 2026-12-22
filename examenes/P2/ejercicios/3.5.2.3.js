import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Sector circular, cuadrado y regla del coseno con GDC",
    tipo: 1,
    puntos: 16,
    traza: "2015MAYMSL02-TZ2-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama muestra un cuadrado $\\text{ABCD}$ y un sector circular $\\text{OAB}$ de centro $\\text{O}$ y radio $r$. Una parte del cuadrado está sombreada y etiquetada como $R$.</p>

    <div class="figura">
      <svg width="360" height="190" viewBox="0 0 360 190" xmlns="http://www.w3.org/2000/svg">
        <!-- O(50, 95), r = 135, ángulo ~ 60°: A(167, 27), B(167, 163), C(303, 163), D(303, 27) -->
        <!-- Región sombreada R: dentro del cuadrado ABCD y fuera del sector OAB -->
        <path d="M 167 27 L 303 27 L 303 163 L 167 163 A 135 135 0 0 0 167 27 Z" fill="#cbd5e1" stroke="none"/>
        <!-- Cuadrado ABCD -->
        <rect x="167" y="27" width="136" height="136" fill="none" stroke="#111" stroke-width="1.4"/>
        <!-- Radios OA y OB -->
        <line x1="50" y1="95" x2="167" y2="27" stroke="#111" stroke-width="1.4"/>
        <line x1="50" y1="95" x2="167" y2="163" stroke="#111" stroke-width="1.4"/>
        <!-- Arco AB -->
        <path d="M 167 27 A 135 135 0 0 1 167 163" fill="none" stroke="#111" stroke-width="1.4"/>
        <!-- Arco ángulo theta -->
        <path d="M 76 80 A 30 30 0 0 1 76 110" fill="none" stroke="#111" stroke-width="1"/>
        <text x="63" y="99" font-family="Georgia, serif" font-style="italic" font-size="13">θ</text>
        <!-- Etiquetas -->
        <text x="35" y="100" font-family="Georgia, serif" font-size="14">O</text>
        <text x="162" y="20" font-family="Georgia, serif" font-size="14">A</text>
        <text x="162" y="179" font-family="Georgia, serif" font-size="14">B</text>
        <text x="306" y="179" font-family="Georgia, serif" font-size="14">C</text>
        <text x="306" y="20" font-family="Georgia, serif" font-size="14">D</text>
        <text x="102" y="55" font-family="Georgia, serif" font-style="italic" font-size="13">r</text>
        <text x="235" y="100" font-family="Georgia, serif" font-style="italic" font-size="14">R</text>
      </svg>
    </div>

    <p style="text-align:center;">$\\text{A}\\widehat{\\text{O}}\\text{B} = \\theta$, donde $0.5 \\le \\theta &lt; \\pi$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; <strong>Muestre que</strong> el área del cuadrado $\\text{ABCD}$ es $2r^2(1 - \\cos\\theta)$.</div>
      <div class="inciso-puntos">[4]</div>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; Cuando $\\theta = \\alpha$, el área del cuadrado $\\text{ABCD}$ es igual al área del sector $\\text{OAB}$.</div>
      <div class="inciso-puntos"></div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(i) &nbsp; <strong>Escriba</strong> el área del sector cuando $\\theta = \\alpha$.</div>
      <div class="inciso-puntos"></div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) &nbsp; <strong>A partir de lo anterior, halle</strong> $\\alpha$.</div>
      <div class="inciso-puntos">[4]</div>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(c) &nbsp; Cuando $\\theta = \\beta$, el área de $R$ es mayor que el doble del área del sector. <strong>Halle</strong> todos los posibles valores de $\\beta$.</div>
      <div class="inciso-puntos">[8]</div>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $\\text{Área}(\\text{ABCD}) = \\text{AB}^2$; por teorema del coseno en $\\triangle\\text{AOB}$: $\\text{AB}^2 = r^2 + r^2 - 2r^2\\cos\\theta = 2r^2(1 - \\cos\\theta)$</span><span style="font-weight:700; white-space:nowrap;">(A1) (M1) A1 A1 AG</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b)(i) $\\frac{1}{2}\\alpha r^2$ (aceptar $2r^2(1 - \\cos\\alpha)$)</span><span style="font-weight:700; white-space:nowrap;">A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b)(ii) $2(1 - \\cos\\alpha) = \\frac{1}{2}\\alpha \\Rightarrow \\alpha = 0.511024 \\Rightarrow \\alpha = 0.511$</span><span style="font-weight:700; white-space:nowrap;">(A1) A2</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Área del segmento $= \\frac{1}{2}\\beta r^2 - \\frac{1}{2}r^2\\sin\\beta$; $R = 2r^2(1 - \\cos\\beta) - \\left(\\frac{1}{2}\\beta r^2 - \\frac{1}{2}r^2\\sin\\beta\\right)$</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) (A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Desigualdad: $R &gt; 2\\left(\\frac{1}{2}\\beta r^2\\right) \\Rightarrow 2(1 - \\cos\\beta) - \\frac{1}{2}\\beta + \\frac{1}{2}\\sin\\beta &gt; \\beta$</span><span style="font-weight:700; white-space:nowrap;">(A1) A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Con GDC, valores críticos $1.30573$ y $2.67369 \\Rightarrow 1.31 &lt; \\beta &lt; 2.67$</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) A1 [Total: 16]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
