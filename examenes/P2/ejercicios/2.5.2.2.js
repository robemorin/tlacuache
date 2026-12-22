import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.2. Amplitud y periodo",
    titulo: "Parámetros de función seno a partir de extremos",
    tipo: 1,
    puntos: 7,
    traza: "2014NOVMSL02-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente figura muestra una parte del gráfico de $y = p\\sin(qx) + r$.</p>

    <div class="figura">
      <svg width="360" height="175" viewBox="0 0 360 175" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;">
        <!-- Ejes: origen en (45, 145); y=2 en Y=25 (escala 60 px/u); x=pi en X=275 (escala 230/pi) -->
        <!-- Líneas guía horizontales -->
        <line x1="45" y1="25" x2="315" y2="25" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
        <line x1="45" y1="55" x2="315" y2="55" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
        <line x1="45" y1="85" x2="315" y2="85" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
        <line x1="45" y1="115" x2="315" y2="115" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
        <!-- Guías verticales en pi/2 (X=160) y pi (X=275) -->
        <line x1="160" y1="25" x2="160" y2="145" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
        <line x1="275" y1="25" x2="275" y2="145" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
        <!-- Ejes -->
        <line x1="45" y1="145" x2="330" y2="145" stroke="#111" stroke-width="1.3"/>
        <polyline points="323,140 330,145 323,150" fill="none" stroke="#111" stroke-width="1.3"/>
        <line x1="45" y1="150" x2="45" y2="12" stroke="#111" stroke-width="1.3"/>
        <polyline points="40,19 45,12 50,19" fill="none" stroke="#111" stroke-width="1.3"/>
        <!-- Curva y = 0.5*sin(3x) + 1.5:
             x=0 -> (45, 55)
             x=pi/6 -> (83.3, 25) [A]
             x=pi/3 -> (121.7, 55)
             x=pi/2 -> (160, 85) [B]
             x=2pi/3 -> (198.3, 55)
             x=5pi/6 -> (236.7, 25)
             x=pi -> (275, 55)
             x=7pi/6 -> (313.3, 85) -->
        <path d="M 45,55 C 59,36 70,25 83.3,25 C 96.7,25 108,36 121.7,55 C 135,74 146.7,85 160,85 C 173.3,85 185,74 198.3,55 C 211.7,36 223.3,25 236.7,25 C 250,25 261.7,36 275,55 C 288.3,74 300,85 313.3,85" fill="none" stroke="#111" stroke-width="1.6"/>
        <!-- Puntos A y B -->
        <circle cx="83.3" cy="25" r="2.6" fill="#111"/>
        <circle cx="160" cy="85" r="2.6" fill="#111"/>
        <text x="79" y="18" font-family="Georgia, serif" font-size="13">A</text>
        <text x="156" y="102" font-family="Georgia, serif" font-size="13">B</text>
        <!-- Etiquetas ejes -->
        <text x="35" y="14" font-family="Georgia, serif" font-size="13" font-style="italic">y</text>
        <text x="332" y="156" font-family="Georgia, serif" font-size="13" font-style="italic">x</text>
        <text x="29" y="29" font-family="Georgia, serif" font-size="12">2</text>
        <text x="20" y="59" font-family="Georgia, serif" font-size="12">1.5</text>
        <text x="29" y="89" font-family="Georgia, serif" font-size="12">1</text>
        <text x="20" y="119" font-family="Georgia, serif" font-size="12">0.5</text>
        <text x="32" y="158" font-family="Georgia, serif" font-size="12">0</text>
        <text x="151" y="164" font-family="Georgia, serif" font-size="12">π/2</text>
        <text x="271" y="164" font-family="Georgia, serif" font-size="12">π</text>
      </svg>
    </div>

    <p>El punto $\\text{A}\\left(\\dfrac{\\pi}{6}, 2\\right)$ es un punto máximo y el punto $\\text{B}\\left(\\dfrac{\\pi}{2}, 1\\right)$ es un punto mínimo. <strong>Halle</strong> el valor de</p>

    <div class="inciso">
      <div class="inciso-texto">(a) $p$;</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) $r$;</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(c) $q$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $p = \\dfrac{2 - 1}{2} = 0.5$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $r = \\dfrac{1 + 2}{2} = 1.5$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Período $= \\dfrac{2\\pi}{3} \\implies q = \\dfrac{2\\pi}{2\\pi/3} = 3$</span><span style="font-weight:700; white-space:nowrap;">M1 (A1) A1 N2 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
