import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.2. Histogramas y diagramas de caja y bigotes",
    titulo: "Media, mediana y diagrama de caja (edades en gimnasia)",
    tipo: 1,
    puntos: 6,
    traza: "2017NOVStudiesSL01-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un grupo de $20$ estudiantes viajan todos juntos a una competición de gimnasia. En la siguiente tabla se muestran sus edades en años.</p>

      <table class="ib-table">
        <tr>
          <th>Edad (años)</th>
          <td>14</td><td>15</td><td>16</td><td>17</td><td>18</td><td>19</td><td>20</td><td>22</td>
        </tr>
        <tr>
          <th>Frecuencia</th>
          <td>1</td><td>2</td><td>7</td><td>1</td><td>4</td><td>1</td><td>1</td><td>3</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Para los estudiantes de este grupo</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) <strong>halle</strong> la media de las edades;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>escriba</strong> la mediana de las edades.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>El primer cuartil de las edades es $16$ y el tercer cuartil es $18.5$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Dibuje con precisión</strong> un diagrama de caja y bigotes, para las edades de estos estudiantes, en la siguiente cuadrícula.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="diagrama-centro">
        <svg width="480" height="190" viewBox="0 0 480 190" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="minorGrid1" width="8" height="8" patternUnits="userSpaceOnUse">
              <path d="M 8 0 L 0 0 0 8" fill="none" stroke="#d1d5db" stroke-width="0.6"/>
            </pattern>
            <pattern id="majorGrid1" width="40" height="40" patternUnits="userSpaceOnUse">
              <rect width="40" height="40" fill="url(#minorGrid1)"/>
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#9ca3af" stroke-width="1"/>
            </pattern>
          </defs>
          <rect x="20" y="10" width="440" height="120" fill="url(#majorGrid1)" stroke="#9ca3af" stroke-width="1"/>
          <line x1="20" y1="130" x2="460" y2="130" stroke="#111" stroke-width="1.5"/>
          <!-- Ticks 13 to 24 (step 40px) -->
          <g font-family="Arial, sans-serif" font-size="12" text-anchor="middle" fill="#111">
            <line x1="20" y1="130" x2="20" y2="136" stroke="#111"/><text x="20" y="152">13</text>
            <line x1="60" y1="130" x2="60" y2="136" stroke="#111"/><text x="60" y="152">14</text>
            <line x1="100" y1="130" x2="100" y2="136" stroke="#111"/><text x="100" y="152">15</text>
            <line x1="140" y1="130" x2="140" y2="136" stroke="#111"/><text x="140" y="152">16</text>
            <line x1="180" y1="130" x2="180" y2="136" stroke="#111"/><text x="180" y="152">17</text>
            <line x1="220" y1="130" x2="220" y2="136" stroke="#111"/><text x="220" y="152">18</text>
            <line x1="260" y1="130" x2="260" y2="136" stroke="#111"/><text x="260" y="152">19</text>
            <line x1="300" y1="130" x2="300" y2="136" stroke="#111"/><text x="300" y="152">20</text>
            <line x1="340" y1="130" x2="340" y2="136" stroke="#111"/><text x="340" y="152">21</text>
            <line x1="380" y1="130" x2="380" y2="136" stroke="#111"/><text x="380" y="152">22</text>
            <line x1="420" y1="130" x2="420" y2="136" stroke="#111"/><text x="420" y="152">23</text>
            <line x1="460" y1="130" x2="460" y2="136" stroke="#111"/><text x="460" y="152">24</text>
            <text x="240" y="176" font-weight="bold">Edad (años)</text>
          </g>
        </svg>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="6" color="gray" alto="26"></tlacuache-renglon>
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
