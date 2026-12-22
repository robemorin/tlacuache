import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.2. Sucesiones geométricas y sumas parciales",
    titulo: "Progresión geométrica y sucesión de potencia",
    tipo: 1,
    puntos: 14,
    traza: "2014NOVMSL02-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Los dos primeros términos de una progresión geométrica $u_n$ son $u_1 = 4$ y $u_2 = 4.2$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a)</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(i) <strong>Halle</strong> la razón.</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) <strong>A partir de lo anterior o de cualquier otro modo, halle</strong> $u_5$.</div>
      <div class="inciso-puntos">[5]</div>
    </div>

    <p>Otra progresión $v_n$ se define mediante $v_n = an^k$, donde $a, k \\in \\mathbb{R}$ y $n \\in \\mathbb{Z}^+$, tal que $v_1 = 0.05$ y $v_2 = 0.25$.</p>

    <div class="inciso">
      <div class="inciso-texto">(b)</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(i) <strong>Halle</strong> el valor de $a$.</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) <strong>Halle</strong> el valor de $k$.</div>
      <div class="inciso-puntos">[5]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(c) <strong>Halle</strong> el menor valor de $n$ para el cual $v_n &gt; u_n$.</div>
      <div class="inciso-puntos">[4]</div>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) (i) $r = \\dfrac{4.2}{4} = 1.05$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 N2</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(ii) $u_5 = 4 \\times 1.05^4 = 4.862025 \\approx 4.86$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1) A1 N2 [5]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) (i) $0.05 = a(1)^k \\implies a = 0.05$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 N2</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(ii) $0.25 = 0.05(2)^k \\implies 2^k = 5 \\implies k = \\log_2 5 \\approx 2.32$</span><span style="font-weight:700; white-space:nowrap;">A1 (A1) A1 N2 [5]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) $0.05n^k &gt; 4(1.05)^{n-1} \\implies n &gt; 7.5799\\dots \\implies n = 8$</span><span style="font-weight:700; white-space:nowrap;">(A1)(A1)(M1) A1 N2 [4]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
