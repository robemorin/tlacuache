import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.5. Composición de funciones",
    titulo: "Función inversa y composición de función cúbica",
    tipo: 1,
    puntos: 6,
    traza: "2015NOVMSL01-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = (x - 5)^3$, para $x \\in \\mathbb{R}$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; <strong>Halle</strong> $f^{-1}(x)$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; Sea $g$ una función tal que $(f \\circ g)(x) = 8x^6$. <strong>Halle</strong> $g(x)$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="15" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) Intercambiar $x$ e $y$: $x = (y - 5)^3 \\Rightarrow y - 5 = \\sqrt[3]{x} \\Rightarrow f^{-1}(x) = \\sqrt[3]{x} + 5$</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $(g(x) - 5)^3 = 8x^6 \\Rightarrow g(x) - 5 = 2x^2 \\Rightarrow g(x) = 2x^2 + 5$</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) A1 [Total: 6]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
