import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.1. Sucesiones aritméticas y sumas parciales",
    titulo: "Progresión aritmética con términos logarítmicos",
    tipo: 1,
    puntos: 6,
    traza: "2015NOVMSL01-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong></p>

    <div class="inciso">
      <div class="inciso-texto">En una progresión aritmética el primer término es $\\ln a$ y la diferencia es $\\ln 3$. El $13.\\!^\\circ$ término de la progresión es $8\\ln 9$. <strong>Halle</strong> el valor de $a$.</div>
      <div class="inciso-puntos">[6]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="16" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$u_{13} = \\ln a + 12\\ln 3 = 8\\ln 9$</span><span style="font-weight:700; white-space:nowrap;">(A1) (M1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Propiedades de logaritmos: $8\\ln 9 = 8\\ln(3^2) = 16\\ln 3 \\Rightarrow \\ln a = 4\\ln 3 = \\ln(3^4) \\Rightarrow a = 81$</span><span style="font-weight:700; white-space:nowrap;">(A1) (A1) (A1) A1 [Total: 6]</span></div>
    </div>

    <div class="ms-seccion">SECCIÓN B
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
