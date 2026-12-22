import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.4. Modelos exponenciales",
    seccion: "2.4.1. Funciones de crecimiento y decaimiento exponencial",
    titulo: "Decaimiento exponencial de medicamento en el cuerpo",
    tipo: 1,
    puntos: 5,
    traza: "2023MAYAASL02-TZ2-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="max-mark">[Puntuación máxima: 5]</div>
    </div>

    <p><strong>${i}.</strong> La cantidad de un medicamento, en miligramos ($\\text{mg}$), presente en el cuerpo de un paciente puede modelizarse mediante la función $A(t) = 500\\text{e}^{-kt}$, donde $k$ es una constante positiva y $t$ es el tiempo en horas transcurrido desde que se administra la dosis inicial.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Escriba</strong> la cantidad de medicamento en el cuerpo del paciente cuando $t = 0$.</div>
      <div class="inciso-puntaje">[1]</div>
    </div>

    <p>Después de tres horas, la cantidad de medicamento en el cuerpo del paciente ha disminuido a $280\\,\\text{mg}$.</p>

    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Halle</strong> el valor de $k$.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>

    <p>La segunda dosis se administra $T$ horas después de la dosis inicial, cuando la cantidad de medicamento en el cuerpo del paciente es de $140\\,\\text{mg}$.</p>

    <div class="inciso">
      <div class="inciso-texto">(c) <strong>Halle</strong> el valor de $T$.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="13" color="gray" alto="26"></tlacuache-renglon>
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
