import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.2. Cálculo diferencial",
    seccion: "5.2.1. Derivada de funciones de potencia",
    titulo: "Derivada de polinomio cúbico y condición de crecimiento",
    tipo: 1,
    puntos: 7,
    traza: "2014MAYMSL01-TZ1-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = px^3 + px^2 + qx$.</p>
      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Halle</strong> $f'(x)$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) Sabiendo que $f'(x) \\ge 0$, <strong>muestre que</strong> $p^2 \\le 3pq$.</div>
        <div class="inciso-puntos">[5]</div>
      </div>
      <div class="respuesta-espacio">
        <tlacuache-renglon n="13" color="#cbd5e1" alto="24"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $f'(x) = 3px^2 + 2px + q$</span><span style="font-weight:700; white-space:nowrap;">A2 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Como $f'(x) \\ge 0$, el discriminante cumple $\\Delta \\le 0$: $(2p)^2 - 4(3p)(q) \\le 0 \\implies 4p^2 - 12pq \\le 0 \\implies p^2 \\le 3pq$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 (R1) R1 A1 AG [5]</span></div>
      </div>

      <div class="ms-seccion">SECCIÓN B
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
