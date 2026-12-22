import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.1. Interés compuesto",
    titulo: "Interés compuesto semestral y tasa equivalente anual",
    tipo: 1,
    puntos: 6,
    traza: "2022MAYAASL02-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">SECCIÓN A</div>
    <p class="seccion-instruccion"><strong>${i}.</strong> 
      Conteste <strong>todas</strong> las preguntas. Las respuestas deben escribirse dentro de los recuadros provistos. Si es necesario, se puede continuar el procedimiento debajo de las líneas.
    </p>

    <div class="puntuacion-max">[Puntuación máxima: 6]</div>
    </div>

    <p><strong>En esta pregunta, dé todas las respuestas aproximadas con dos cifras decimales.</strong></p>

    <p>
      Sam invierte $\\$1700$ en una cuenta de ahorros que paga una tasa de interés nominal anual del $2.74\\%$, compuesto semestralmente. Sam no realiza ningún otro depósito ni retiro de esta cuenta.
    </p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span><strong>Halle</strong> la cantidad que tendrá Sam en su cuenta al cabo de $10$ años.</div>
      <div class="puntos">[3]</div>
    </div>

    <p>
      David también invierte $\\$1700$ en una cuenta de ahorros que paga una tasa de interés anual del $r\\%$, compuesto anualmente. David no realiza ningún otro depósito ni retiro de esta cuenta.
    </p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span><strong>Halle</strong> el valor de $r$ necesario para que la cantidad en la cuenta de David al cabo de $10$ años sea igual a la cantidad en la cuenta de Sam.</div>
      <div class="puntos">[2]</div>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span><strong>Halle</strong> el interés que ganará David a lo largo de los $10$ años.</div>
      <div class="puntos">[1]</div>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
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
