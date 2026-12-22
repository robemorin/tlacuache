import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.2. Depreciación anual",
    titulo: "Depreciación anual de automóvil e interés compuesto",
    tipo: 1,
    puntos: 6,
    traza: "2023MAYAASL02-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="max-mark">[Puntuación máxima: 6]</span>
    </div>

    <p><strong>${i}.</strong> 
      El valor de un automóvil está dado por la función $C = 40\\,000(0.91)^t$, donde $t$ se mide en años desde el 1 de enero de 2023 y $C$ está en dólares estadounidenses ($\\$$).
    </p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Escriba</strong> la tasa anual de depreciación del automóvil.</div>
      <div class="inciso-puntaje">[1]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Halle</strong> el valor del automóvil el 1 de enero de 2028.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>

    <p>
      Alvie quiere comprar este automóvil. El 1 de enero de 2023, invirtió $\\$15\\,000$ en una cuenta que genera un interés anual del $3\\%$ compuesto anualmente. No realiza ningún depósito adicional ni retiros de la cuenta.
    </p>
    <p>
      Alvie desea comprar este automóvil por su valor el 1 de enero de 2028. Además del dinero en su cuenta, necesitará $\\$M$ adicionales.
    </p>

    <div class="inciso">
      <div class="inciso-texto">(c) <strong>Halle</strong> el valor de $M$.</div>
      <div class="inciso-puntaje">[3]</div>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="12" color="gray" alto="26"></tlacuache-renglon>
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
