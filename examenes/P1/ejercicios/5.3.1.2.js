import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.1. Puntos máximos y mínimos locales",
    titulo: "Segunda derivada, tangente y máximo local de polinomio",
    tipo: 1,
    puntos: 14,
    traza: "2015MAYMSL01-TZ1-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La derivada de una función $f$ viene dada por $f'(x) = 3x^2 - 2kx - 9$, donde $k$ es una constante.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong> $f''(x)$.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <p>El gráfico de $f$ tiene un punto de inflexión cuando $x = 1$.</p>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Muestre que</strong> $k = 3$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(c) <strong>Halle</strong> $f'(-2)$.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(d) <strong>Halle</strong> la ecuación de la tangente a la curva de $f$ en $(-2, 1)$, expresando la respuesta en la forma $y = ax + b$.</div>
      <div class="inciso-puntos">[4]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(e) Dado que $f'(-1) = 0$, <strong>explique</strong> por qué el gráfico de $f$ tiene un máximo local cuando $x = -1$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $f''(x) = 6x - 2k$</span><span style="font-weight:700; white-space:nowrap;">A1A1 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $f''(1) = 0 \\implies 6(1) - 2k = 0 \\implies k = 3$</span><span style="font-weight:700; white-space:nowrap;">(M1) M1 A1 AG N0 [3]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) $f'(-2) = 3(-2)^2 - 6(-2) - 9 = 12 + 12 - 9 = 15$</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(d) Pendiente $= 15$; $1 = 15(-2) + b \\implies b = 31 \\implies y = 15x + 31$</span><span style="font-weight:700; white-space:nowrap;">M1 M1 (A1) A1 N2 [4]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(e) $f''(-1) = 6(-1) - 6 = -12 &lt; 0$, por tanto existe un máximo local en $x = -1$</span><span style="font-weight:700; white-space:nowrap;">R1 (M1) A1 AG N0 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
