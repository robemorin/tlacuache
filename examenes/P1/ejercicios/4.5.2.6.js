import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.2. Distribución Binomial",
    titulo: "Distribución binomial e inversa en viajes en autobús",
    tipo: 1,
    puntos: 6,
    traza: "2023MAYAIHL01-TZ2-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Akar comienza un nuevo trabajo en Australia y necesita viajar diariamente de Wollongong a Sídney y viceversa. Viaja al trabajo durante $28$ días consecutivos y, por lo tanto, realiza $56$ viajes sencillos. Akar realiza todos los viajes en autobús.</p>
    <p>La probabilidad de que consiga asiento en el autobús en cualquier viaje sencillo es $0.86$.</p>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(a) &nbsp;<strong>Determine</strong> el número esperado de estos $56$ viajes en los que Akar consigue asiento en el autobús.</div>
      <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(b) &nbsp;<strong>Halle</strong> la probabilidad de que Akar consiga asiento en al menos $50$ viajes durante estos $28$ días.</div>
      <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
    </div>
    <p>La probabilidad de que Akar consiga asiento en como máximo $n$ viajes es al menos $0.25$.</p>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(c) &nbsp;<strong>Halle</strong> el menor valor posible de $n$.</div>
      <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
    </div>
    <div class="respuesta-box">
      <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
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
