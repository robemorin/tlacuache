import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.1. Razones trigonométricas en triángulos rectángulos",
    titulo: "Trigonometría y perímetro en pantalla de lámpara cónica",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYStudiesSL01-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La pantalla de una lámpara tiene forma de cono. Su estructura de alambre consta de un anillo circular y cuatro piezas rectas de igual longitud que van unidas al anillo en los puntos $A$, $B$, $C$ y $D$.</p>
      <p>El anillo tiene su centro en el punto $O$ y un radio de $20$ centímetros. Las piezas rectas se encuentran en el punto $V$, que está sobre la vertical del punto $O$, y el ángulo que forman con la base de la pantalla de la lámpara es igual a $60^\\circ$.</p>
      <p>Toda esta información se muestra en la siguiente figura.</p>

      <div class="diagrama-centro">
        <svg width="360" height="260" viewBox="0 0 360 260" xmlns="http://www.w3.org/2000/svg">
          <text x="245" y="25" font-family="Arial, sans-serif" font-size="11" font-weight="700">la figura no está</text>
          <text x="240" y="40" font-family="Arial, sans-serif" font-size="11" font-weight="700">dibujada a escala</text>
          <!-- Base ellipse -->
          <ellipse cx="160" cy="215" rx="85" ry="26" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Vertical height VO (dashed) -->
          <line x1="160" y1="30" x2="160" y2="215" stroke="#111" stroke-width="1.1" stroke-dasharray="5,4"/>
          <!-- Radius OC (dashed) -->
          <line x1="160" y1="215" x2="245" y2="215" stroke="#111" stroke-width="1.1" stroke-dasharray="5,4"/>
          <!-- Right angle at O -->
          <polyline points="160,203 172,203 172,215" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Slant edges VA, VB, VC, VD -->
          <line x1="160" y1="30" x2="75" y2="215" stroke="#111" stroke-width="1.5"/>
          <line x1="160" y1="30" x2="132" y2="239" stroke="#111" stroke-width="1.5"/>
          <line x1="160" y1="30" x2="245" y2="215" stroke="#111" stroke-width="1.5"/>
          <line x1="160" y1="30" x2="188" y2="191" stroke="#111" stroke-width="1.5"/>
          <!-- Angle 60 deg arc at C -->
          <path d="M 222 215 A 23 23 0 0 1 235 194" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Labels -->
          <text x="156" y="22" font-family="Georgia, serif" font-size="13">V</text>
          <text x="61" y="220" font-family="Georgia, serif" font-size="13">A</text>
          <text x="125" y="255" font-family="Georgia, serif" font-size="13">B</text>
          <text x="250" y="220" font-family="Georgia, serif" font-size="13">C</text>
          <text x="193" y="189" font-family="Georgia, serif" font-size="13">D</text>
          <text x="145" y="227" font-family="Georgia, serif" font-size="13">O</text>
          <text x="180" y="232" font-family="Georgia, serif" font-size="12">20 cm</text>
          <text x="204" y="206" font-family="Georgia, serif" font-size="12">60°</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la longitud de una de estas piezas rectas que tiene la estructura de alambre.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la longitud total de alambre que se necesita para construir esta estructura de alambre. <strong>Dé</strong> la respuesta en centímetros, redondeando al número de milímetros más cercano.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="18" color="gray" alto="28"></tlacuache-renglon>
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
