import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.1. Notación de funciones",
    titulo: "Función racional: cero, asíntotas y función inversa",
    tipo: 1,
    puntos: 7,
    traza: "2023MAYAASL01-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 7]</span>
      </div>

      <p><strong>${i}.</strong> La función $f$ está definida por $f(x) = \\dfrac{7x + 7}{2x - 4}$ para $x \\in \\mathbb{R}$, $x \\ne 2$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span><strong>Halle</strong> el cero de $f(x)$.</div>
        <div class="puntos">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span>Para el gráfico de $y = f(x)$, <strong>escriba</strong> la ecuación de</div>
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
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span><strong>Halle</strong> $f^{-1}(x)$, la función inversa de $f(x)$.</div>
        <div class="puntos">[3]</div>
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
