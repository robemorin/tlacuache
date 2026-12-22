import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.2. Modelos lineales",
    seccion: "2.2.2. Pendiente (gradiente) e intersecciones con los ejes",
    titulo: "Pendiente, ecuación e intersecciones de una recta",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYStudiesSL01-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La recta $L$ corta al eje $x$ en el punto $A$ y al eje $y$ en el punto $B$, tal y como se muestra en la figura.</p>

      <div class="diagrama-centro">
        <svg width="260" height="205" viewBox="0 0 260 205" xmlns="http://www.w3.org/2000/svg">
          <!-- Axes -->
          <line x1="40" y1="185" x2="40" y2="18" stroke="#111" stroke-width="1.3"/>
          <polyline points="35,25 40,18 45,25" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="25" y1="170" x2="240" y2="170" stroke="#111" stroke-width="1.3"/>
          <polyline points="233,165 240,170 233,175" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Line L -->
          <line x1="34" y1="28" x2="96" y2="194" stroke="#111" stroke-width="1.5"/>
          <!-- Labels -->
          <text x="27" y="20" font-family="Georgia, serif" font-style="italic" font-size="13">y</text>
          <text x="242" y="182" font-family="Georgia, serif" font-style="italic" font-size="13">x</text>
          <text x="26" y="184" font-family="Georgia, serif" font-size="13">O</text>
          <text x="22" y="38" font-family="Georgia, serif" font-style="italic" font-size="13">L</text>
          <text x="46" y="48" font-family="Georgia, serif" font-size="13">B</text>
          <text x="92" y="164" font-family="Georgia, serif" font-size="13">A</text>
        </svg>
      </div>

      <p>La longitud del segmento de recta $OB$ es tres veces la longitud del segmento de recta $OA$, donde $O$ es el origen.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la pendiente de $L$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>El punto $(2, 6)$ pertenece a $L$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la ecuación de $L$ en la forma $y = mx + c$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la coordenada $x$ del punto $A$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="8" color="gray" alto="28"></tlacuache-renglon>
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
