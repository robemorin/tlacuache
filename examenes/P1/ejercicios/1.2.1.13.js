import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.1. Sucesiones aritméticas y sumas parciales",
    titulo: "Progresión aritmética: entrenamiento de pesas de Sergei",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYStudiesSL01-TZ1-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sergei está entrenando para ser levantador de pesas. Cada día entrena en el gimnasio local levantando una barra metálica con pesas. Realiza levantamientos sucesivos. Después de cada levantamiento, se <strong>añade</strong> la misma cantidad de peso a la barra para aumentar el peso a levantar.</p>
      <p>Los pesos de cada uno de los levantamientos de Sergei forman una progresión aritmética.</p>
      <p>El amigo de Sergei, Yuri, registra el peso de cada levantamiento. Desafortunadamente, el lunes pasado, Yuri extravió todos los registros excepto dos. Ese día, Sergei levantó $21\\text{ kg}$ en el tercer levantamiento y $46\\text{ kg}$ en el octavo levantamiento.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Para ese día,
          <div class="subapartado">(i) <strong>halle</strong> cuánto peso se añadió después de cada levantamiento;</div>
          <div class="subapartado">(ii) <strong>halle</strong> el peso del primer levantamiento de Sergei.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>Ese día, Sergei realizó $12$ levantamientos sucesivos.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el peso <strong>total</strong> combinado de estos levantamientos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
