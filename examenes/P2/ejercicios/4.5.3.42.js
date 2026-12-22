import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal y desviación típica desde el RIC",
    tipo: 1,
    puntos: 5,
    traza: "2023MAYAASL02-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="max-mark">[Puntuación máxima: 5]</span>
    </div>

    <p><strong>${i}.</strong> 
      Una empresa fabrica tubos metálicos para cuadros de bicicletas. Los diámetros de los tubos, $D\\,\\text{mm}$, siguen una distribución normal con media $32$ y desviación típica $\\sigma$. El rango intercuartil de los diámetros es $0.28$.
    </p>

    <div class="inciso">
      <div class="inciso-texto"><strong>Halle</strong> el valor de $\\sigma$.</div>
      <div class="inciso-puntaje">[5]</div>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="16" color="gray" alto="28"></tlacuache-renglon>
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
