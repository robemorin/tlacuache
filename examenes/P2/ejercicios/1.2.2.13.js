import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.2. Sucesiones geométricas y sumas parciales",
    titulo: "Progresión geométrica infinita y progresión aritmética",
    tipo: 1,
    puntos: 14,
    traza: "2011NOVMSL02-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) Considere una progresión geométrica infinita con $u_1 = 40$ y $r = \\dfrac{1}{2}$.
          <div class="subapartado">(i) <strong>Halle</strong> $u_4$.</div>
          <div class="subapartado">(ii) <strong>Halle</strong> la suma de la progresión infinita.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <p><strong>${i}.</strong> Considere una progresión aritmética de $n$ términos, cuyo primer término es $(-36)$ y cuyo octavo término es $(-8)$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b)
          <div class="subapartado">(i) <strong>Halle</strong> la diferencia común.</div>
          <div class="subapartado">(ii) <strong>Muestre que</strong> $S_n = 2n^2 - 38n$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) La suma de la progresión geométrica infinita es igual al doble de la suma de la progresión aritmética. <strong>Halle</strong> $n$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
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
