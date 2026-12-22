import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.1. Puntos máximos y mínimos locales",
    titulo: "Bosquejo de función con CPG y punto máximo local",
    tipo: 1,
    puntos: 5,
    traza: "2021MAYAASL02-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 5]</span>
    </div>

    <p><strong>${i}.</strong> Sea $f(x) = 3x - 4^{0.15x^2}$ para $0 \\le x \\le 3$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> <strong>Dibuje aproximadamente</strong> el gráfico de $f$ en la siguiente cuadrícula.</div>
      <span class="puntos">[3]</span>
    </div>

    <div class="figura-box">
      <tlacuache-ejes width="400" height="320" x-min="-0.5" x-max="3.5" y-min="-3" y-max="5.5"
          x-step="1" y-step="1" x-label="x" y-label="y" grid="both">
      </tlacuache-ejes>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> <strong>Halle</strong> el valor de $x$ para el cual $f'(x) = 0$.</div>
      <span class="puntos">[2]</span>
    </div>

    <div class="respuesta-box">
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
