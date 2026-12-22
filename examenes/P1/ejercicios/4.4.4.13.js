import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de Venn y conteo en deportes de campamento",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYStudiesSL01-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En un campamento de verano, todos los niños han de practicar al menos un deporte. Pueden elegir entre fútbol ($F$) y baloncesto ($B$). Hay 15 niños que practican los dos deportes.</p>
      <p>El número de niños que juegan solo al fútbol es el doble que el número de niños que juegan solo al baloncesto.</p>
      <p>Sea $x$ el número de niños que juegan solo al fútbol.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> una expresión, en función de $x$, para representar el número de niños que juegan solo al baloncesto.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Complete</strong> el diagrama de Venn utilizando los datos anteriores.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="diagrama-centro">
        <svg width="340" height="175" viewBox="0 0 340 175" xmlns="http://www.w3.org/2000/svg">
          <rect x="28" y="10" width="295" height="155" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="12" y="24" font-family="Georgia, serif" font-style="italic" font-size="14">U</text>
          <circle cx="135" cy="88" r="58" fill="none" stroke="#111" stroke-width="1.3"/>
          <circle cx="215" cy="88" r="58" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="72" y="45" font-family="Georgia, serif" font-style="italic" font-size="14">F</text>
          <text x="272" y="45" font-family="Georgia, serif" font-style="italic" font-size="14">B</text>
        </svg>
      </div>

      <p>En este campamento de verano hay 120 niños.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el número de niños que juegan solo al fútbol.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Escriba</strong> el valor de $n(F)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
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
