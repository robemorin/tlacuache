import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Asíntotas e intersección de una función racional simple",
    tipo: 1,
    puntos: 6,
    traza: "2014NOVMSL01-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = p + \\dfrac{9}{x - q}$, para $x \\ne q$. La recta $x = 3$ es una asíntota vertical al gráfico de $f$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Escriba</strong> el valor de $q$.</div>
      <div class="inciso-puntos">[1]</div>
    </div>
    <p>El gráfico de $f$ tiene una intersección con el eje $y$ en $(0, 4)$.</p>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Halle</strong> el valor de $p$.</div>
      <div class="inciso-puntos">[4]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(c) <strong>Escriba</strong> la ecuación de la asíntota horizontal del gráfico de $f$.</div>
      <div class="inciso-puntos">[1]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $q = 3$</span><span style="font-weight:700; white-space:nowrap;">A1 N1 [1]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $f(0) = 4 \\implies p + \\frac{9}{0 - 3} = 4 \\implies p - 3 = 4$</span><span style="font-weight:700; white-space:nowrap;">(A1)(M1)(A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$p = 7$</span><span style="font-weight:700; white-space:nowrap;">A1 N3 [4]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) $y = 7$ (debe ser una ecuación)</span><span style="font-weight:700; white-space:nowrap;">A1 N1 [1]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
