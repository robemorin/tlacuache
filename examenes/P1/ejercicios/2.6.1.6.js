import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.6. Logaritmos",
    seccion: "2.6.1. Resolución de ecuaciones exponenciales simples",
    titulo: "Propiedades de logaritmos naturales y ecuación simple",
    tipo: 1,
    puntos: 6,
    traza: "2014NOVMSL01-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong></p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Escriba</strong> la expresión $3\\ln 2 - \\ln 4$ de la forma $\\ln k$, donde $k \\in \\mathbb{Z}$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>A partir de lo anterior o de cualquier otro modo, resuelva</strong> $3\\ln 2 - \\ln 4 = -\\ln x$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="14" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) Aplicación correcta de leyes de logaritmos: $\\ln 2^3 - \\ln 4 = \\ln 8 - \\ln 4$</span><span style="font-weight:700; white-space:nowrap;">(A1)(A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$\\ln 2$ (aceptar $k = 2$)</span><span style="font-weight:700; white-space:nowrap;">A1 N2 [3]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $\\ln 2 = -\\ln x \\implies \\ln 2 = \\ln\\left(\\frac{1}{x}\\right)$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$x = \\frac{1}{2}$</span><span style="font-weight:700; white-space:nowrap;">A1 N2 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
