import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.2. Histogramas y diagramas de caja y bigotes",
    titulo: "Mediana, moda y diagrama de caja y bigotes",
    tipo: 1,
    puntos: 6,
    traza: "2015NOVStudiesSL01-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> A una clase compuesta por $15$ alumnos se les pregunta cuántos lápices llevan a clase. Se obtuvieron los siguientes resultados:</p>
      <p style="text-align: center;">$5,\\; 7,\\; 4,\\; 5,\\; 6,\\; 7,\\; 7,\\; 4,\\; 6,\\; 5,\\; 4,\\; 6,\\; 7,\\; 2,\\; 11$</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Para estos resultados, <strong>escriba</strong></div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) la mediana;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) la moda.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>Para estos resultados, el primer y el tercer cuartil son $4$ y $7$, respectivamente.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Dibuje con precisión</strong> un diagrama de caja y bigotes que represente estos resultados.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="diagrama-centro">
        <tlacuache-ejes width="480" height="160" x-min="0" x-max="12" y-min="0" y-max="4" x-step="1" y-step="1" x-label="Número de lápices" y-label="" grid="major"></tlacuache-ejes>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="7" color="gray" alto="28"></tlacuache-renglon>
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
