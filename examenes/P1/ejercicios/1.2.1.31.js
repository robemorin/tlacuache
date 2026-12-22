import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.1. Sucesiones aritméticas y sumas parciales",
    titulo: "Término general y posición en progresión aritmética",
    tipo: 1,
    puntos: 6,
    traza: "2008MAYMSL01-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere la progresión aritmética $2, \\; 5, \\; 8, \\; 11, \\; \\dots$</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $u_{101}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $n$ tal que $u_n = 152$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $d = 3$; sustitución en $u_n = u_1 + (n-1)d$: $u_{101} = 2 + 100 \\times 3 = 302$</span><span style="font-weight:700; white-space:nowrap;">(A1) (M1) A1 N3 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $152 = 2 + (n-1) \\times 3 \\Rightarrow 150 = 3(n-1) \\Rightarrow 50 = n - 1 \\Rightarrow n = 51$</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) A1 N2 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
