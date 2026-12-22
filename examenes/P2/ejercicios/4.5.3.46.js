import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal y valores tipificados de desviación",
    tipo: 1,
    puntos: 4,
    traza: "2024MAYAASL02-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="max-mark">[Puntuación máxima: 4]</div>
    </div>

    <p><strong>${i}.</strong> La variable aleatoria $X$ sigue una distribución normal de media $10$ y desviación típica $2$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; <strong>Halle</strong> la probabilidad de que $X$ esté más de $1.5$ desviaciones típicas por encima de la media.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>

    <p>La probabilidad de que $X$ esté más de $k$ desviaciones típicas por encima de la media es $0.1$, donde $k \\in \\mathbb{R}$.</p>

    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; <strong>Halle</strong> el valor de $k$.</div>
      <div class="inciso-puntaje">[2]</div>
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
