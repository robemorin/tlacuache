import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.2. Probabilidad de sucesos combinados y mutuamente excluyentes",
    titulo: "Probabilidad de sucesos combinados y complemento",
    tipo: 1,
    puntos: 6,
    traza: "2014MAYMSL01-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Celeste desea alquilar un taxi de una empresa que dispone de un gran número de taxis. La empresa asigna los taxis al azar.</p>
      <p style="margin-left: 24px;">
        La probabilidad de que un taxi sea amarillo es $0.4$.<br>
        La probabilidad de que un taxi sea Fiat es $0.3$.<br>
        La probabilidad de que un taxi sea amarillo o Fiat es $0.6$.
      </p>
      <p><strong>Halle</strong> la probabilidad de que el taxi alquilado por Celeste <strong>no</strong> sea un Fiat amarillo.</p>
      <div class="respuesta-espacio">
        <tlacuache-renglon n="12" color="#cbd5e1" alto="24"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$\\text{P}(Y \\cap F) = \\text{P}(Y) + \\text{P}(F) - \\text{P}(Y \\cup F) = 0.4 + 0.3 - 0.6 = 0.1$.<br>Complemento: $\\text{P}\\bigl((Y \\cap F)'\\bigr) = 1 - 0.1 = 0.9$</span><span style="font-weight:700; white-space:nowrap;">(R1) (M1) (A1) A1 (M1) A1 [6]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
