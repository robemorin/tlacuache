import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.2. Cálculo diferencial",
    seccion: "5.2.3. Rectas tangentes y normales",
    titulo: "Recta tangente, normal e intersección con parábola",
    tipo: 1,
    puntos: 7,
    traza: "2023NOVAASL02-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="max-mark">[Puntuación máxima: 7]</div>
    </div>

    <p><strong>${i}.</strong> Considere la función definida por $f(x) = x^2 - 10x$. El gráfico de $f$ pasa por el punto $A(4, -24)$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; (i) &nbsp; <strong>Halle</strong> la pendiente de la tangente al gráfico de $f$ en el punto $A$.</div>
      <div class="inciso-puntaje"></div>
    </div>
    <div class="inciso subinciso">
      <div class="inciso-texto">(ii) &nbsp; <strong>A partir de lo anterior, escriba</strong> la pendiente de la normal al gráfico de $f$ en el punto $A$.</div>
      <div class="inciso-puntaje">[3]</div>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; <strong>Escriba</strong> la ecuación de la normal al gráfico de $f$ en el punto $A$.</div>
      <div class="inciso-puntaje">[1]</div>
    </div>

    <p>La normal al gráfico de $f$ en el punto $A$ interseca al gráfico de $f$ nuevamente en un segundo punto $B$.</p>

    <div class="inciso">
      <div class="inciso-texto">(c) &nbsp; <strong>Halle</strong> las coordenadas de $B$.</div>
      <div class="inciso-puntaje">[3]</div>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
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
