import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.2. Modelos lineales",
    seccion: "2.2.1. Ecuaciones de la recta",
    titulo: "Punto medio, pendiente y ecuación general de una recta",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYStudiesSL01-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El punto $\\text{A}$ tiene coordenadas $(4, -8)$ y el punto $\\text{B}$ tiene coordenadas $(-2, 4)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> las coordenadas de $\\text{C}$, el punto medio del segmento de recta $\\text{AB}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>El punto $\\text{D}$ tiene coordenadas $(-3, 1)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la pendiente de la recta $\\text{DC}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la ecuación de la recta $\\text{DC}$. <strong>Escriba</strong> su respuesta en la forma $ax + by + d = 0$, donde $a$, $b$ y $d$ son números enteros.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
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
