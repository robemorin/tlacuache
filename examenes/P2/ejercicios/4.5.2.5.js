import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.2. Distribución Binomial",
    titulo: "Distribución binomial y varianza de extracciones",
    tipo: 1,
    puntos: 6,
    traza: "2016NOVMSL02-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> Un bote contiene $5$ discos rojos, $10$ discos azules y $m$ discos verdes. Se saca un disco al azar y se repone. Este proceso se lleva a cabo cuatro veces.</p>
      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Escriba</strong> la probabilidad de que el primer disco que se saque sea rojo.</div>
        <div class="inciso-puntos">[1]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) Sea $X$ el número de discos rojos que se sacan. <strong>Halle</strong> el menor valor de $m$ para el cual $\\operatorname{Var}(X) &lt; 0.6$.</div>
        <div class="inciso-puntos">[5]</div>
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
