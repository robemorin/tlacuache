import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.1. Sucesiones aritméticas y sumas parciales",
    titulo: "Progresión aritmética: diferencia, término 10 y suma",
    tipo: 1,
    puntos: 6,
    traza: "2017NOVMSL01-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> En una progresión aritmética, el primer término es $8$ y el segundo término es $5$.</p>
      <div class="inciso">
        <div class="inciso-texto">(a) &nbsp;<strong>Halle</strong> la diferencia común.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) &nbsp;<strong>Halle</strong> el décimo término.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) &nbsp;<strong>Halle</strong> la suma de los diez primeros términos.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="13" color="gray" alto="28"></tlacuache-renglon>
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
