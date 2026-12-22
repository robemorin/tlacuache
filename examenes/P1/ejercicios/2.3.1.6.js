import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.1. Ecuaciones cuadráticas",
    titulo: "Discriminante cuadrático y condición de raíces iguales",
    tipo: 1,
    puntos: 6,
    traza: "2015MAYMSL01-TZ1-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = px^2 + (10 - p)x + \\dfrac{5}{4}p - 5$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Muestre que</strong> el discriminante de $f(x)$ es $100 - 4p^2$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Halle</strong> los valores de $p$ para que $f(x) = 0$ tenga dos raíces <strong>iguales</strong>.</div>
      <div class="inciso-puntos">[3]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="14" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $\\Delta = (10 - p)^2 - 4p\\left(\\frac{5}{4}p - 5\\right) = 100 - 20p + p^2 - 5p^2 + 20p = 100 - 4p^2$</span><span style="font-weight:700; white-space:nowrap;">A1 A1A1 AG N0 [3]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $\\Delta = 0 \\implies 100 - 4p^2 = 0 \\implies p^2 = 25 \\implies p = \\pm 5$</span><span style="font-weight:700; white-space:nowrap;">(R1)(A1) A1 N2 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
