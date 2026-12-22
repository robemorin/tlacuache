import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.2. Modelos lineales",
    seccion: "2.2.1. Ecuaciones de la recta",
    titulo: "Mediatriz de un segmento: punto medio y pendiente",
    tipo: 1,
    puntos: 5,
    traza: "2023MAYAASL01-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 5]</span>
      </div>

      <p><strong>${i}.</strong> El punto $\\text{P}$ tiene coordenadas $(-3, 2)$ y el punto $\\text{Q}$ tiene coordenadas $(15, -8)$. El punto $\\text{M}$ es el punto medio de $[\\text{PQ}]$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span><strong>Halle</strong> las coordenadas de $\\text{M}$.</div>
        <div class="puntos">[2]</div>
      </div>

      <p>La recta $L$ es perpendicular a $[\\text{PQ}]$ y pasa por $\\text{M}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span><strong>Halle</strong> la pendiente de $L$.</div>
        <div class="puntos">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span><strong>A partir de lo anterior, escriba</strong> la ecuación de $L$.</div>
        <div class="puntos">[1]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="13" color="gray" alto="28"></tlacuache-renglon>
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
