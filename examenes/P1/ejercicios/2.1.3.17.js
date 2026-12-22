import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Función racional: asíntotas, intersecciones y gráfica",
    tipo: 1,
    puntos: 5,
    traza: "2023MAYAASL01-TZ2-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 5]</span>
      </div>

      <p><strong>${i}.</strong> Una función $f$ está definida por $f(x) = 1 - \\dfrac{1}{x - 2}$, donde $x \\in \\mathbb{R}$, $x \\ne 2$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span>El gráfico de $y = f(x)$ tiene una asíntota vertical y una asíntota horizontal. <strong>Escriba</strong> la ecuación de</div>
        <div class="puntos"></div>
      </div>
      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(i)</span>la asíntota vertical;</div>
        <div class="puntos"></div>
      </div>
      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(ii)</span>la asíntota horizontal.</div>
        <div class="puntos">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span><strong>Halle</strong> las coordenadas del punto donde el gráfico de $y = f(x)$ corta a</div>
        <div class="puntos"></div>
      </div>
      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(i)</span>el eje $y$;</div>
        <div class="puntos"></div>
      </div>
      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(ii)</span>el eje $x$.</div>
        <div class="puntos">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span>En los siguientes ejes, <strong>dibuje aproximadamente</strong> el gráfico de $y = f(x)$, mostrando todas las características halladas en los apartados (a) y (b).</div>
        <div class="puntos">[1]</div>
      </div>

      <div class="figura-box">
        <tlacuache-ejes width="300" height="300" x-min="-5" x-max="5" y-min="-5" y-max="5"
            x-step="1" y-step="1" x-label="x" y-label="y" grid="major" aspect-ratio="equal">
        </tlacuache-ejes>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="6" color="gray" alto="26"></tlacuache-renglon>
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
