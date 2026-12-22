import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.2. Amplitud y periodo",
    titulo: "Amplitud, período y parámetros de función sinusoidal",
    tipo: 1,
    puntos: 6,
    traza: "2015MAYMSL01-TZ2-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = a\\sin(bx)$, donde $b &gt; 0$. El siguiente diagrama muestra una parte del gráfico de $f$.</p>

    <div class="figura">
      <svg width="420" height="190" viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;">
        <!-- Cuadrícula: origen en (130, 95); cada pi/4 = 28 px; cada 1 unidad y = 24 px -->
        <!-- Líneas horizontales y = -3..3 -->
        <g stroke="#cbd5e1" stroke-width="0.9">
          <line x1="18" y1="23" x2="382" y2="23"/>
          <line x1="18" y1="47" x2="382" y2="47"/>
          <line x1="18" y1="71" x2="382" y2="71"/>
          <line x1="18" y1="119" x2="382" y2="119"/>
          <line x1="18" y1="143" x2="382" y2="143"/>
          <line x1="18" y1="167" x2="382" y2="167"/>
          <!-- Líneas verticales x = -pi..9pi/4 -->
          <line x1="18" y1="23" x2="18" y2="167"/>
          <line x1="46" y1="23" x2="46" y2="167"/>
          <line x1="74" y1="23" x2="74" y2="167"/>
          <line x1="102" y1="23" x2="102" y2="167"/>
          <line x1="158" y1="23" x2="158" y2="167"/>
          <line x1="186" y1="23" x2="186" y2="167"/>
          <line x1="214" y1="23" x2="214" y2="167"/>
          <line x1="242" y1="23" x2="242" y2="167"/>
          <line x1="270" y1="23" x2="270" y2="167"/>
          <line x1="298" y1="23" x2="298" y2="167"/>
          <line x1="326" y1="23" x2="326" y2="167"/>
          <line x1="354" y1="23" x2="354" y2="167"/>
          <line x1="382" y1="23" x2="382" y2="167"/>
        </g>
        <!-- Ejes -->
        <line x1="18" y1="95" x2="398" y2="95" stroke="#111" stroke-width="1.3"/>
        <polyline points="391,90 398,95 391,100" fill="none" stroke="#111" stroke-width="1.3"/>
        <line x1="130" y1="180" x2="130" y2="10" stroke="#111" stroke-width="1.3"/>
        <polyline points="125,17 130,10 135,17" fill="none" stroke="#111" stroke-width="1.3"/>
        <!-- Curva 3*sin(2x):
             x = -3pi/4 -> (46, 23)
             x = -pi/2 -> (74, 95)
             x = -pi/4 -> (102, 167)
             x = 0 -> (130, 95)
             x = pi/4 -> (158, 23)
             x = pi/2 -> (186, 95)
             x = 3pi/4 -> (214, 167)
             x = pi -> (242, 95)
             x = 5pi/4 -> (270, 23)
             x = 3pi/2 -> (298, 95)
             x = 7pi/4 -> (326, 167)
             x = 2pi -> (354, 95)
             x = 9pi/4 -> (382, 23) -->
        <path d="M 32,48 C 37,30 41,23 46,23 C 56,23 64,60 74,95 C 84,130 92,167 102,167 C 112,167 120,130 130,95 C 140,60 148,23 158,23 C 168,23 176,60 186,95 C 196,130 204,167 214,167 C 224,167 232,130 242,95 C 252,60 260,23 270,23 C 280,23 288,60 298,95 C 308,130 316,167 326,167 C 336,167 344,130 354,95 C 364,60 372,23 382,23" fill="none" stroke="#111" stroke-width="1.5"/>
        <!-- Etiquetas -->
        <text x="120" y="13" font-family="Georgia, serif" font-size="13" font-style="italic">y</text>
        <text x="401" y="101" font-family="Georgia, serif" font-size="13" font-style="italic">x</text>
        <text x="116" y="27" font-family="Georgia, serif" font-size="11">3</text>
        <text x="116" y="51" font-family="Georgia, serif" font-size="11">2</text>
        <text x="116" y="75" font-family="Georgia, serif" font-size="11">1</text>
        <text x="111" y="123" font-family="Georgia, serif" font-size="11">−1</text>
        <text x="111" y="147" font-family="Georgia, serif" font-size="11">−2</text>
        <text x="111" y="171" font-family="Georgia, serif" font-size="11">−3</text>
        <text x="58" y="110" font-family="Georgia, serif" font-size="11">−π/2</text>
        <text x="178" y="110" font-family="Georgia, serif" font-size="11">π/2</text>
        <text x="238" y="110" font-family="Georgia, serif" font-size="11">π</text>
        <text x="287" y="110" font-family="Georgia, serif" font-size="11">3π/2</text>
        <text x="346" y="110" font-family="Georgia, serif" font-size="11">2π</text>
      </svg>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(a)</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(i) <strong>Halle</strong> el período de $f$.</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) <strong>Escriba</strong> la amplitud de $f$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b)</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(i) <strong>Escriba</strong> el valor de $a$.</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) <strong>Halle</strong> el valor de $b$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="9" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) (i) Período $= \\pi$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 N2</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(ii) Amplitud $= 3$</span><span style="font-weight:700; white-space:nowrap;">A1 N1 [3]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) (i) $a = 3$</span><span style="font-weight:700; white-space:nowrap;">A1 N1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(ii) $b = \\dfrac{2\\pi}{\\pi} = 2$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 N2 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
