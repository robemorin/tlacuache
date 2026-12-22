import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.2. Sucesiones geométricas y sumas parciales",
    titulo: "Progresión geométrica infinita en cuadrados inscritos",
    tipo: 1,
    puntos: 15,
    traza: "2014MAYMSL01-TZ1-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Los lados de un cuadrado miden $16\\text{ cm}$ de longitud. Se unen los puntos medios de los lados de este cuadrado para formar un nuevo cuadrado y cuatro triángulos (diagrama 1). El proceso se repite dos veces, tal como se muestra en los diagramas 2 y 3.</p>
      <div class="figura">
        <svg width="480" height="165" viewBox="0 0 480 165" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 12px;">
          <!-- Diagram 1 -->
          <g transform="translate(20, 22)">
            <line x1="0" y1="-10" x2="45" y2="-10" stroke="#111" stroke-width="1"/>
            <polygon points="0,-10 5,-13 5,-7" fill="#111"/>
            <text x="52" y="-6">16</text>
            <line x1="72" y1="-10" x2="116" y2="-10" stroke="#111" stroke-width="1"/>
            <polygon points="116,-10 111,-13 111,-7" fill="#111"/>
            <rect x="0" y="0" width="116" height="116" fill="none" stroke="#111" stroke-width="1.2"/>
            <polygon points="0,58 0,116 58,116" fill="#9ca3af" stroke="#111" stroke-width="1"/>
            <polygon points="58,0 116,58 58,116 0,58" fill="none" stroke="#111" stroke-width="1.2"/>
            <line x1="-10" y1="58" x2="-10" y2="78" stroke="#111" stroke-width="1"/>
            <polygon points="-10,58 -13,63 -7,63" fill="#111"/>
            <text x="-16" y="92" font-style="italic">x<tspan dy="3" font-size="9">1</tspan></text>
            <line x1="-10" y1="98" x2="-10" y2="116" stroke="#111" stroke-width="1"/>
            <polygon points="-10,116 -13,111 -7,111" fill="#111"/>
            <text x="12" y="104" font-style="italic">A<tspan dy="3" font-size="9">1</tspan></text>
            <text x="26" y="135">diagrama 1</text>
          </g>
          <!-- Diagram 2 -->
          <g transform="translate(182, 22)">
            <rect x="0" y="0" width="116" height="116" fill="none" stroke="#111" stroke-width="1.2"/>
            <polygon points="0,58 0,116 58,116" fill="#9ca3af" stroke="#111" stroke-width="1"/>
            <polygon points="58,0 116,58 58,116 0,58" fill="none" stroke="#111" stroke-width="1.2"/>
            <polygon points="29,29 29,87 0,58" fill="#9ca3af" stroke="#111" stroke-width="1"/>
            <rect x="29" y="29" width="58" height="58" fill="none" stroke="#111" stroke-width="1.2"/>
            <text x="26" y="135">diagrama 2</text>
          </g>
          <!-- Diagram 3 -->
          <g transform="translate(344, 22)">
            <rect x="0" y="0" width="116" height="116" fill="none" stroke="#111" stroke-width="1.2"/>
            <polygon points="0,58 0,116 58,116" fill="#9ca3af" stroke="#111" stroke-width="1"/>
            <polygon points="58,0 116,58 58,116 0,58" fill="none" stroke="#111" stroke-width="1.2"/>
            <polygon points="29,29 29,87 0,58" fill="#9ca3af" stroke="#111" stroke-width="1"/>
            <rect x="29" y="29" width="58" height="58" fill="none" stroke="#111" stroke-width="1.2"/>
            <polygon points="29,58 29,87 58,87" fill="#9ca3af" stroke="#111" stroke-width="1"/>
            <polygon points="58,29 87,58 58,87 29,58" fill="none" stroke="#111" stroke-width="1.2"/>
            <text x="26" y="135">diagrama 3</text>
          </g>
        </svg>
      </div>
      <p>Sea $x_n$ la longitud de uno de los lados iguales de cada nuevo triángulo.<br>
      Sea $A_n$ el área de cada nuevo triángulo.</p>
      <div class="inciso">
        <div class="inciso-texto">(a) La siguiente tabla muestra los valores de $x_n$ y $A_n$, para $1 \\le n \\le 3$. <strong>Copie</strong> y complete la tabla.</div>
        <div class="inciso-puntos">[4]</div>
      </div>
      <table class="tabla-ib">
        <tr>
          <th>$n$</th>
          <td>$1$</td>
          <td>$2$</td>
          <td>$3$</td>
        </tr>
        <tr>
          <th>$x_n$</th>
          <td>$8$</td>
          <td class="sombreado"></td>
          <td>$4$</td>
        </tr>
        <tr>
          <th>$A_n$</th>
          <td>$32$</td>
          <td>$16$</td>
          <td class="sombreado"></td>
        </tr>
      </table>
      <div class="inciso">
        <div class="inciso-texto">(b) El proceso descrito anteriormente se repite. <strong>Halle</strong> $A_6$.</div>
        <div class="inciso-puntos">[4]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) Considere un cuadrado inicial de lado de longitud $k\\text{ cm}$. El proceso descrito anteriormente se repite indefinidamente. El área total de las regiones sombreadas es $k\\text{ cm}^2$. <strong>Halle</strong> el valor de $k$.</div>
        <div class="inciso-puntos">[7]</div>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $x_2 = \\sqrt{32}$ ($= 4\\sqrt{2}$); &nbsp; $A_3 = 8$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1) A1 A1 [4]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Progresión geométrica de $A_n$ con $u_1 = 32$ y $r = \\dfrac{1}{2}$: $A_6 = 32\\left(\\dfrac{1}{2}\\right)^5 = 1$</span><span style="font-weight:700; white-space:nowrap;">(R1) (A1) (A1) A1 [4]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Área del primer triángulo: $\\dfrac{1}{2}\\left(\\dfrac{k}{2}\\right)^2 = \\dfrac{k^2}{8}$. Suma infinita: $\\dfrac{k^2 / 8}{1 - 1/2} = k \\implies \\dfrac{k^2}{4} = k \\implies k^2 = 4k \\implies k = 4$ (ya que $k &gt; 0$).</span><span style="font-weight:700; white-space:nowrap;">(R1) (A1) (M1) A1 (A1) (M1) A1 [7]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
