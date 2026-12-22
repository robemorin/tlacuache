import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Asíntotas, intersecciones y gráfica de función racional",
    tipo: 1,
    puntos: 5,
    traza: "2021NOVAASL01-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 5]</span>
      </div>

      <p><strong>${i}.</strong> La función $f$ viene dada por $f(x) = \\dfrac{2x + 4}{3 - x}$, donde $x \\in \\mathbb{R},\\ x \\neq 3$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(a)</span><strong>Escriba</strong> la ecuación de:
        </div>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;">
          <span class="subapartado-letra">(i)</span>La asíntota vertical del gráfico de $f$
        </div>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;">
          <span class="subapartado-letra">(ii)</span>La asíntota horizontal del gráfico de $f$
        </div>
        <span class="puntos">[2]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(b)</span><strong>Halle</strong> las coordenadas de los puntos donde el gráfico de $f$ corta:
        </div>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;">
          <span class="subapartado-letra">(i)</span>Al eje $x$
        </div>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;">
          <span class="subapartado-letra">(ii)</span>Al eje $y$
        </div>
        <span class="puntos">[2]</span>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="26"></tlacuache-renglon>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="continuacion-label">(Continuación pregunta 3)</div>
        <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
          <div class="apartado-texto" style="flex:1;">
            <span class="apartado-letra">(c)</span>En los siguientes ejes de coordenadas, <strong>dibuje aproximadamente</strong> el gráfico de $f$.
          </div>
          <span class="puntos">[1]</span>
        </div>
        <div class="figura-box">
          <tlacuache-ejes width="400" height="360" x-min="-16" x-max="16" y-min="-16" y-max="16"
              x-step="5" y-step="5" x-label="x" y-label="y" grid="none" aspect-ratio="equal">
          </tlacuache-ejes>
        </div>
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
