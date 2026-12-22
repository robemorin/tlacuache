import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Diagrama de árbol, variable aleatoria discreta y esperanza",
    tipo: 1,
    puntos: 16,
    traza: "2008MAYMSL01-TZ1-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un dado de <strong>cuatro caras</strong> tiene tres caras azules y una cara roja. Se lanza el dado.</p>
      <p>Sea $B$ el suceso de que caiga una cara azul hacia abajo, y $R$ el suceso de que caiga una cara roja hacia abajo.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Escriba</strong>:
          <div class="subapartado">(i) $\\text{P}(B)$;</div>
          <div class="subapartado">(ii) $\\text{P}(R)$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) Si cae una cara azul hacia abajo, el dado no se vuelve a lanzar. Si cae la cara roja hacia abajo, el dado se lanza una vez más. Esto se representa mediante el siguiente diagrama de árbol, donde $p$, $s$ y $t$ son probabilidades.
          <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
            <svg width="340" height="175" viewBox="0 0 340 175" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="14">
              <!-- Primera ramificación desde (40, 72) -->
              <line x1="40" y1="72" x2="145" y2="24" stroke="#111" stroke-width="1.4"/>
              <line x1="40" y1="72" x2="145" y2="120" stroke="#111" stroke-width="1.4"/>
              <text x="84" y="42" font-style="italic" fill="#111">p</text>
              <text x="152" y="28" font-style="italic" fill="#111">B</text>
              <text x="150" y="125" font-style="italic" fill="#111">R</text>
              <!-- Segunda ramificación desde (166, 120) -->
              <line x1="166" y1="120" x2="265" y2="78" stroke="#111" stroke-width="1.4"/>
              <line x1="166" y1="120" x2="265" y2="162" stroke="#111" stroke-width="1.4"/>
              <text x="210" y="94" font-style="italic" fill="#111">t</text>
              <text x="210" y="154" font-style="italic" fill="#111">s</text>
              <text x="272" y="82" font-style="italic" fill="#111">B</text>
              <text x="272" y="167" font-style="italic" fill="#111">R</text>
            </svg>
          </div>
          <strong>Halle</strong> el valor de $p$, de $s$ y de $t$.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Guiseppi juega un juego en el que lanza el dado. Si cae una cara azul hacia abajo, obtiene $2$ puntos y termina. Si cae la cara roja hacia abajo, obtiene $1$ punto y lanza una vez más. Sea $X$ la puntuación total obtenida.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c)
          <div class="subapartado">(i) <strong>Muestre que</strong> $\\text{P}(X = 3) = \\dfrac{3}{16}$.</div>
          <div class="subapartado">(ii) <strong>Halle</strong> $\\text{P}(X = 2)$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d)
          <div class="subapartado">(i) <strong>Construya</strong> una tabla de distribución de probabilidad para $X$.</div>
          <div class="subapartado">(ii) <strong>Calcule</strong> el valor esperado de $X$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (e) Si la puntuación total es $3$, Guiseppi gana $\\$10$. Si la puntuación total es $2$, Guiseppi no gana nada.
          <p style="margin-top:6px;">Guiseppi juega el juego dos veces. <strong>Halle</strong> la probabilidad de que gane exactamente $\\$10$.</p>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(i) $\\text{P}(B) = \\dfrac{3}{4}$; &nbsp;&nbsp;(ii) $\\text{P}(R) = \\dfrac{1}{4}$</span><span style="font-weight:700; white-space:nowrap;">A1 A1 N1N1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $p = \\dfrac{3}{4}$, &nbsp;$s = \\dfrac{1}{4}$, &nbsp;$t = \\dfrac{3}{4}$</span><span style="font-weight:700; white-space:nowrap;">A1 A1 N1N1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c)(i) $\\text{P}(X = 3) = \\text{P}(\\text{obtener } 1 \\text{ y luego } 2) = \\dfrac{1}{4} \\times \\dfrac{3}{4} = \\dfrac{3}{16}$</span><span style="font-weight:700; white-space:nowrap;">A1 AG N0</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c)(ii) $\\text{P}(X = 2) = \\dfrac{1}{4} \\times \\dfrac{1}{4} + \\dfrac{3}{4} = \\dfrac{13}{16}$ (o bien $1 - \\dfrac{3}{16} = \\dfrac{13}{16}$)</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 N2 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;">
          <span>(d)(i) Tabla de distribución de probabilidad:
            <table class="ib-table" style="margin:6px 0;">
              <tr><th>$x$</th><td>$2$</td><td>$3$</td></tr>
              <tr><th>$\\text{P}(X = x)$</th><td>$\\dfrac{13}{16}$</td><td>$\\dfrac{3}{16}$</td></tr>
            </table>
          </span>
          <span style="font-weight:700; white-space:nowrap;">A2 N2</span>
        </div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(d)(ii) $\\text{E}(X) = \\sum x\\,\\text{P}(X = x) = 2\\left(\\dfrac{13}{16}\\right) + 3\\left(\\dfrac{3}{16}\\right) = \\dfrac{35}{16}$ $\\left(= 2\\dfrac{3}{16}\\right)$</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) A1 N2 [5]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(e) Ganar $\\$10$ implica obtener $3$ una vez y $2$ la otra vez: $\\text{P}(3)\\times\\text{P}(2) + \\text{P}(2)\\times\\text{P}(3) = 2\\left(\\dfrac{13}{16}\\times\\dfrac{3}{16}\\right) = \\dfrac{78}{256} = \\dfrac{39}{128}$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 (M1) A1 N3 [4]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
