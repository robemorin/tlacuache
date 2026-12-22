import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.1. Ecuaciones cuadráticas",
    titulo: "Intersección de parábola y recta mediante discriminante",
    tipo: 1,
    puntos: 8,
    traza: "2015MAYMSL02-TZ2-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong></p>

    <div class="inciso">
      <div class="inciso-texto">Sean $f(x) = kx^2 + kx$ y $g(x) = x - 0.8$. Los gráficos de $f$ y $g$ se intersecan en dos puntos distintos. <strong>Halle</strong> los posibles valores de $k$.</div>
      <div class="inciso-puntos">[8]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="16" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Igualar $f(x) = g(x) \\Rightarrow kx^2 + (k - 1)x + 0.8 = 0$</span><span style="font-weight:700; white-space:nowrap;">(M1) M1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Discriminante $\\Delta = (k - 1)^2 - 4(k)(0.8) = k^2 - 5.2k + 1 &gt; 0$</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) R1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Raíces críticas: $k = 0.2$ y $k = 5 \\Rightarrow k &lt; 0.2$, $k \\neq 0$, $k &gt; 5$</span><span style="font-weight:700; white-space:nowrap;">(A1) A2 [Total: 8]</span></div>
    </div>

    <div class="ms-seccion">SECCIÓN B
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
