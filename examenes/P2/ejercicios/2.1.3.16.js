import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Raíces y bosquejo gráfico de función exponencial con CPG",
    tipo: 1,
    puntos: 5,
    traza: "2021NOVAASL02-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 5]</span>
      </div>

      <p><strong>${i}.</strong> Considere la función $f(x) = \\mathrm{e}^{-x^2} - 0.5$, para $-2 \\leq x \\leq 2$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(a)</span><strong>Halle</strong> los valores de $x$ para los cuales $f(x) = 0$.
        </div>
        <span class="puntos">[2]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(b)</span>En la siguiente cuadrícula, <strong>dibuje aproximadamente</strong> el gráfico de $f$.
        </div>
        <span class="puntos">[3]</span>
      </div>

      <div class="respuesta-box" style="text-align:center;">
        <tlacuache-ejes width="360" height="320" x-min="-2.2" x-max="2.2" y-min="-2.2" y-max="2.2"
            x-step="1" y-step="1" x-label="x" y-label="y" grid="both" aspect-ratio="equal">
        </tlacuache-ejes>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="7" color="gray" alto="26"></tlacuache-renglon>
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
