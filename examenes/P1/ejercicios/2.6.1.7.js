import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.6. Logaritmos",
    seccion: "2.6.1. Resolución de ecuaciones exponenciales simples",
    titulo: "Resolución de ecuación exponencial con misma base",
    tipo: 1,
    puntos: 6,
    traza: "2015MAYMSL01-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong></p>

    <div class="inciso">
      <div class="inciso-texto">(a) Dado que $2^m = 8$ y $2^n = 16$, <strong>escriba</strong> el valor de $m$ y el de $n$.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>A partir de lo anterior o de cualquier otro modo, resuelva</strong> $8^{2x + 1} = 16^{2x - 3}$.</div>
      <div class="inciso-puntos">[4]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="14" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $m = 3$, $n = 4$</span><span style="font-weight:700; white-space:nowrap;">A1A1 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $2^{3(2x+1)} = 2^{4(2x-3)} \\implies 6x + 3 = 8x - 12 \\implies 2x = 15 \\implies x = \\frac{15}{2}$ (o $7.5$)</span><span style="font-weight:700; white-space:nowrap;">(M1) M1 A1 A1 N2 [4]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
