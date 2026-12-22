import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.5. Composición de funciones",
    titulo: "Composición de funciones cuadráticas, gráfica y soluciones",
    tipo: 1,
    puntos: 8,
    traza: "2017MAYMSL02-TZ2-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> Sean $f(x) = x^2 - 1$ y $g(x) = x^2 - 2$, para $x \\in \\mathbb{R}$.</p>
      <div class="inciso">
        <div class="inciso-texto">(a) &nbsp;<strong>Muestre que</strong> $(f \\circ g)(x) = x^4 - 4x^2 + 3$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) &nbsp;En la siguiente cuadrícula, <strong>dibuje aproximadamente</strong> la gráfica de $(f \\circ g)(x)$, para $0 \\le x \\le 2.25$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="figura-box">
        <tlacuache-ejes width="420" height="310" x-min="-0.25" x-max="2.5" y-min="-2" y-max="10.5"
            x-step="1" y-step="5" x-label="x" y-label="y" grid="major">
        </tlacuache-ejes>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) &nbsp;La ecuación $(f \\circ g)(x) = k$ tiene exactamente dos soluciones, para $0 \\le x \\le 2.25$. <strong>Halle</strong> los posibles valores de $k$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="continuacion-label">(Continuación pregunta 6)</div>
        <tlacuache-renglon n="15" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            Consultar markscheme oficial.
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
