import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.1. Antiderivadas de funciones de potencia",
    titulo: "Antiderivada de función polinómica con condición inicial",
    tipo: 1,
    puntos: 6,
    traza: "2015NOVMSL01-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong></p>

    <div class="inciso">
      <div class="inciso-texto">Sea $f'(x) = 6x^2 - 5$. Sabiendo que $f(2) = -3$, <strong>halle</strong> $f(x)$.</div>
      <div class="inciso-puntos">[6]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="16" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Integrar: $f(x) = 2x^3 - 5x + C$</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) (A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Sustituir $(2, -3)$: $2(2)^3 - 5(2) + C = -3 \\Rightarrow 6 + C = -3 \\Rightarrow C = -9$</span><span style="font-weight:700; white-space:nowrap;">M1 (A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$f(x) = 2x^3 - 5x - 9$</span><span style="font-weight:700; white-space:nowrap;">A1 [Total: 6]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
