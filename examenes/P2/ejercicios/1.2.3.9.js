import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.3. Aplicaciones de crecimiento y decrecimiento",
    titulo: "Progresiones aritmética y geométrica en dosis médicas",
    tipo: 1,
    puntos: 16,
    traza: "2019MAYStudiesSL02-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        El primer día que está en el hospital, a Kiri le dan $u_1$ miligramos ($\\text{mg}$) de un medicamento determinado. La cantidad de medicamento que le dan a Kiri va aumentando cada día, siempre en la misma cantidad ($d$). El séptimo día le dan $21\\text{ mg}$ de medicamento y el undécimo día le dan $29\\text{ mg}$.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Escriba</strong> una ecuación, en función de $u_1$ y $d$, que represente la cantidad de medicamento que le dan
          <div class="subapartado">(i) el séptimo día;</div>
          <div class="subapartado">(ii) el undécimo día.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> el valor de $d$ y el valor de $u_1$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Kiri toma este medicamento durante $30$ días.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Calcule</strong> la cantidad total del medicamento (en $\\text{mg}$) que habrá tomado.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>
        Ted también está ingresado en el hospital y el primer día le ponen una inyección de $20\\text{ mg}$ de antibiótico. La cantidad de antibiótico que le dan a Ted va disminuyendo un $50\\%$ cada día. Es decir, el segundo día a Ted le ponen una inyección de $10\\text{ mg}$ de antibiótico, el tercer día le ponen $5\\text{ mg}$, y así sucesivamente.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d)
          <div class="subapartado">(i) <strong>Halle</strong> la cantidad de antibiótico (en $\\text{mg}$) que le ponen a Ted el quinto día.</div>
          <div class="subapartado">(ii) La cantidad diaria de antibiótico que le ponen a Ted será por primera vez inferior a $0.06\\text{ mg}$ el $k\\text{.º}$ día. <strong>Halle</strong> el valor de $k$.</div>
          <div class="subapartado">(iii) <strong>A partir de lo anterior, halle</strong> la cantidad total de antibiótico (en $\\text{mg}$) que le habrán dado a Ted durante esos $k$ primeros días.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[9]</div>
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
