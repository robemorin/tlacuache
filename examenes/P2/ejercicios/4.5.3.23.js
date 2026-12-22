import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal e inversa en altura de plantas",
    tipo: 1,
    puntos: 7,
    traza: "2008MAYMSL02-TZ2-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Las alturas de ciertas plantas siguen una distribución normal. Las plantas se clasifican en tres categorías.</p>
      <p>El $12.92\\%$ más bajo pertenece a la categoría $\\text{A}$.<br>
      El $10.38\\%$ más alto pertenece a la categoría $\\text{C}$.<br>
      Todas las demás plantas pertenecen a la categoría $\\text{B}$, con alturas comprendidas entre $r\\text{ cm}$ y $t\\text{ cm}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Complete</strong> el siguiente diagrama para representar esta información.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="380" height="140" viewBox="0 0 380 140" xmlns="http://www.w3.org/2000/svg">
          <line x1="20" y1="120" x2="360" y2="120" stroke="black" stroke-width="1.3"/>
          <path d="M 30 118 C 90 115, 130 20, 190 20 C 250 20, 290 115, 350 118" fill="none" stroke="black" stroke-width="1.8"/>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Sabiendo que la altura media es $6.84\\text{ cm}$ y la desviación típica es $0.25\\text{ cm}$, <strong>halle</strong> el valor de $r$ y el de $t$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
