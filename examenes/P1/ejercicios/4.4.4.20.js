import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de árbol, probabilidad condicionada y binomial",
    tipo: 1,
    puntos: 15,
    traza: "2014NOVMSL01-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Adam va al colegio en coche ($C$) o en bicicleta ($B$). Cada día, existe la misma probabilidad de que vaya en coche que de que vaya en bicicleta.</p>
    <p>La probabilidad de que llegue tarde ($L$) al colegio es igual a $\\dfrac{1}{6}$ si va en coche.</p>
    <p>La probabilidad de que llegue tarde al colegio es igual a $\\dfrac{1}{3}$ si va en bicicleta.</p>
    <p>Esta información aparece representada en el siguiente diagrama de árbol.</p>

    <div class="figura">
      <svg width="360" height="210" viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;">
        <!-- Raíz (30, 105) -> C (145, 55), B (145, 155) -->
        <line x1="30" y1="105" x2="145" y2="55" stroke="#111" stroke-width="1.3"/>
        <line x1="30" y1="105" x2="145" y2="155" stroke="#111" stroke-width="1.3"/>
        <!-- Desde C (172, 55) -> L (285, 22), L' (285, 88) -->
        <line x1="172" y1="55" x2="285" y2="22" stroke="#111" stroke-width="1.3"/>
        <line x1="172" y1="55" x2="285" y2="88" stroke="#111" stroke-width="1.3"/>
        <!-- Desde B (172, 155) -> L (285, 122), L' (285, 188) -->
        <line x1="172" y1="155" x2="285" y2="122" stroke="#111" stroke-width="1.3"/>
        <line x1="172" y1="155" x2="285" y2="188" stroke="#111" stroke-width="1.3"/>
        <!-- Nodos -->
        <text x="152" y="60" font-family="Georgia, serif" font-size="14" font-style="italic">C</text>
        <text x="152" y="160" font-family="Georgia, serif" font-size="14" font-style="italic">B</text>
        <text x="292" y="26" font-family="Georgia, serif" font-size="14" font-style="italic">L</text>
        <text x="292" y="92" font-family="Georgia, serif" font-size="14" font-style="italic">L'</text>
        <text x="292" y="126" font-family="Georgia, serif" font-size="14" font-style="italic">L</text>
        <text x="292" y="192" font-family="Georgia, serif" font-size="14" font-style="italic">L'</text>
        <!-- Probabilidades -->
        <text x="82" y="70" font-family="Georgia, serif" font-size="13">1/2</text>
        <text x="82" y="150" font-family="Georgia, serif" font-size="13">1/2</text>
        <text x="220" y="30" font-family="Georgia, serif" font-size="13">1/6</text>
        <text x="224" y="88" font-family="Georgia, serif" font-size="13" font-style="italic">p</text>
        <text x="220" y="130" font-family="Georgia, serif" font-size="13">1/3</text>
        <text x="220" y="188" font-family="Georgia, serif" font-size="13">2/3</text>
      </svg>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong> el valor de $p$.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Halle</strong> la probabilidad de que Adam viaje en coche y llegue tarde al colegio.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(c) <strong>Halle</strong> la probabilidad de que Adam llegue tarde al colegio.</div>
      <div class="inciso-puntos">[4]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(d) Sabiendo que Adam ha llegado tarde al colegio, <strong>halle</strong> la probabilidad de que haya viajado en coche.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
    <p>La semana próxima Adam irá tres veces al colegio.</p>
    <div class="inciso">
      <div class="inciso-texto">(e) <strong>Halle</strong> la probabilidad de que Adam llegue tarde exactamente una vez.</div>
      <div class="inciso-puntos">[4]</div>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $p = 1 - \\frac{1}{6} = \\frac{5}{6}$</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $\\text{P}(C \\cap L) = \\frac{1}{2} \\times \\frac{1}{6} = \\frac{1}{12}$</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) $\\text{P}(L) = \\frac{1}{2}\\times\\frac{1}{6} + \\frac{1}{2}\\times\\frac{1}{3} = \\frac{1}{12} + \\frac{1}{6} = \\frac{3}{12} = \\frac{1}{4}$</span><span style="font-weight:700; white-space:nowrap;">(M1)(M1)(A1) A1 N3 [4]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(d) $\\text{P}(C \\mid L) = \\dfrac{1/12}{3/12} = \\dfrac{1}{3}$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1) A1 N2 [3]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(e) $X \\sim \\text{B}\\left(3, \\frac{1}{4}\\right) \\implies \\binom{3}{1}\\left(\\frac{1}{4}\\right)^1\\left(\\frac{3}{4}\\right)^2 = 3\\left(\\frac{1}{4}\\right)\\left(\\frac{9}{16}\\right) = \\dfrac{27}{64}$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1)(A1) A1 N2 [4]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
