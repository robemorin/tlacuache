import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.2. Depreciación anual",
    titulo: "Depreciación anual de automóvil en dos etapas",
    tipo: 1,
    puntos: 7,
    traza: "2024MAYAASL02-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="max-mark">[Puntuación máxima: 7]</div>
    </div>

    <p><strong>${i}.</strong> Darren compra un automóvil por $\\$35\\,000$. El valor del automóvil disminuye un $15\\%$ en el primer año.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; <strong>Halle</strong> el valor del automóvil al final del primer año.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>

    <p>Después del primer año, el valor del automóvil disminuye un $11\\%$ en cada año siguiente.</p>

    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; <strong>Halle</strong> el valor del automóvil de Darren $10$ años después de comprarlo, dando su respuesta redondeada al dólar más cercano.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>

    <p>Cuando Darren ha tenido el automóvil durante $n$ años completos, el valor del automóvil es menor que el $10\\%$ de su valor original.</p>

    <div class="inciso">
      <div class="inciso-texto">(c) &nbsp; <strong>Halle</strong> el menor valor de $n$.</div>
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
