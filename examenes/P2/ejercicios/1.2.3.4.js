import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.3. Aplicaciones de crecimiento y decrecimiento",
    titulo: "Progresiones aritmética y geométrica en péndulos",
    tipo: 1,
    puntos: 15,
    traza: "2023MAYAISL02-TZ2-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Daina fabrica péndulos para venderlos en un mercado. Planea fabricar $10$ péndulos el primer día y, en cada día posterior, fabricar $6$ más que el día anterior.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> el número de péndulos que fabricaría el duodécimo día.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Planea fabricar péndulos durante un <strong>total</strong> de $15$ días como preparación para ir al mercado.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el número total de péndulos que tendría disponibles en el mercado.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Daina desea tener al menos $1000$ péndulos disponibles para vender en el mercado y, por lo tanto, decide aumentar su producción. Sigue planeando fabricar $10$ péndulos el primer día, pero en cada día posterior fabricará $x$ más que el día anterior.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Dado que seguirá fabricando péndulos durante un total de $15$ días, <strong>calcule</strong> el mínimo valor entero de $x$ requerido para alcanzar su objetivo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Daina prueba uno de sus péndulos. Suelta la esfera del extremo del péndulo para que oscile libremente. El punto desde el cual la suelta se muestra como la posición inicial en el lado izquierdo del siguiente diagrama. Daina comienza a registrar las distancias recorridas por la esfera <strong>después</strong> de que esta haya alcanzado la posición extrema, representada en el lado derecho del diagrama.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="380" height="215" viewBox="0 0 380 215" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#111"/>
            </marker>
          </defs>
          <!-- Pivote -->
          <circle cx="190" cy="18" r="4" fill="#111"/>
          <!-- Cuerda izquierda (posición inicial) -->
          <line x1="190" y1="18" x2="105" y2="108" stroke="#111" stroke-width="1.5"/>
          <circle cx="105" cy="108" r="10" fill="#94a3b8" stroke="#111" stroke-width="1.5"/>
          <text x="122" y="112" font-family="Arial, Helvetica, sans-serif" font-size="11">posición inicial</text>
          <!-- Cuerda derecha (posición extrema) -->
          <line x1="190" y1="18" x2="268" y2="115" stroke="#111" stroke-width="1.4" stroke-dasharray="4,4"/>
          <circle cx="268" cy="115" r="10" fill="#cbd5e1" stroke="#111" stroke-width="1.3" stroke-dasharray="3,2"/>
          <!-- Trayectoria inicial punteada -->
          <path d="M 115 118 Q 190 162 258 122" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="6,4"/>
          <!-- Oscilación u1 (derecha a izquierda) -->
          <path d="M 262 135 Q 190 176 122 140" fill="none" stroke="#111" stroke-width="1.3" marker-end="url(#arrow)"/>
          <text x="72" y="143" font-family="Georgia, serif" font-size="12" font-style="italic">u₁ = 17.1</text>
          <!-- Oscilación u2 (izquierda a derecha) -->
          <path d="M 128 156 Q 190 190 256 156" fill="none" stroke="#111" stroke-width="1.3" marker-end="url(#arrow)"/>
          <text x="262" y="160" font-family="Georgia, serif" font-size="12" font-style="italic">u₂ = 16.245</text>
          <!-- Oscilación u3 (derecha a izquierda) -->
          <path d="M 248 175 Q 190 205 136 177" fill="none" stroke="#111" stroke-width="1.3" marker-end="url(#arrow)"/>
          <text x="118" y="182" font-family="Georgia, serif" font-size="12" font-style="italic">u₃</text>
        </svg>
      </div>

      <p>En cada oscilación sucesiva, la distancia que recorrió la esfera fue el $95\\%$ de su distancia anterior. Durante la primera oscilación que registró Daina, la esfera recorrió una distancia de $17.1\\text{ cm}$. Durante la segunda oscilación que registró, recorrió una distancia de $16.245\\text{ cm}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Calcule</strong> la distancia que recorrió la esfera durante la quinta oscilación registrada.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Calcule</strong> la distancia total que recorrió la esfera durante las primeras $16$ oscilaciones registradas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Calcule</strong> la distancia que recorrió la esfera antes de que Daina comenzara a registrar.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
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
