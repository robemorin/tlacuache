import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.4. Modelos exponenciales",
    seccion: "2.4.1. Funciones de crecimiento y decaimiento exponencial",
    titulo: "Modelo exponencial: temperatura de bizcocho en horno",
    tipo: 1,
    puntos: 6,
    traza: "2017NOVStudiesSL01-TZ0-12"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sejah quiere hacer un bizcocho y, para ello, mete en el horno ya precalentado un molde que contiene la masa del bizcocho. En el centro de la masa del bizcocho la temperatura, $T$, en grados Celsius ($^\\circ\\text{C}$) viene dada por</p>
      $$T(t) = 150 - a \\times (1.1)^{-t}$$
      <p>donde $t$ es el tiempo, en minutos, transcurrido desde que se metió el molde del bizcocho en el horno. En el siguiente diagrama se muestra el gráfico de $T$.</p>

      <div class="diagrama-centro">
        <tlacuache-ejes width="360" height="220" x-min="0" x-max="65" y-min="0" y-max="165"
            x-step="60" y-step="150" x-label="t (minutos)" y-label="T (°C)" grid="none">
          <tlacuache-plot fn="150 - 132*(1.1)^(-x)" color="black" stroke-width="2"></tlacuache-plot>
        </tlacuache-ejes>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> qué representa, en el contexto de la pregunta, el valor $150$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>La temperatura en el centro de la masa del bizcocho era igual a $18^\\circ\\text{C}$ cuando se metió el molde en el horno.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $a$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>El molde se saca del horno $15$ minutos después de que la temperatura en el centro de la masa haya alcanzado los $130^\\circ\\text{C}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el tiempo total que el molde está en el horno.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="8" color="gray" alto="26"></tlacuache-renglon>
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
