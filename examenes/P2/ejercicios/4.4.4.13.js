import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Probabilidad total con dos máquinas y porcentaje",
    tipo: 1,
    puntos: 7,
    traza: "2011MAYMSL02-TZ1-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una empresa utiliza dos máquinas, A y B, para fabricar cajas. La máquina A fabrica el $60\\%$ de las cajas.</p>
      <p style="margin-left: 24px;">
        El $80\\%$ de las cajas fabricadas por la máquina A pasan la inspección.<br>
        El $90\\%$ de las cajas fabricadas por la máquina B pasan la inspección.
      </p>
      <p>Se selecciona una caja al azar.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la probabilidad de que pase la inspección.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) La empresa desearía que la probabilidad de que una caja pase la inspección fuera $0.87$. <strong>Halle</strong> el porcentaje de cajas que debería fabricar la máquina B para lograrlo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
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
