import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.1. Geometría de sólidos (3D)",
    seccion: "3.1.2. Volumen de cuerpos compuestos (prismas, pirámides, cilindros, conos, esferas)",
    titulo: "Geometría 3D, volumen de pirámide, notación científica y coseno",
    tipo: 1,
    puntos: 19,
    traza: "2016MAYStudiesSL02-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La Gran Pirámide de Guiza en Egipto es una pirámide recta con base cuadrada. La pirámide está hecha de piedra maciza. Los lados de la base miden $230\\text{ m}$ de longitud. El siguiente diagrama representa esta pirámide, rotulada $\\text{VABCD}$.</p>
      <p>$\\text{V}$ es el vértice de la pirámide. $\\text{O}$ es el centro de la base, $\\text{ABCD}$. $\\text{M}$ es el punto medio de $\\text{AB}$. El ángulo $\\text{ABV} = 58.3^\\circ$.</p>

      <div class="diagrama-centro">
        <svg width="360" height="220" viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="13">
          <text x="235" y="18" font-family="Arial, sans-serif" font-size="11" font-weight="bold">el diagrama no está a escala</text>
          <!-- Base ABCD -->
          <line x1="65" y1="190" x2="215" y2="190" stroke="#111" stroke-width="1.4"/>
          <line x1="215" y1="190" x2="290" y2="130" stroke="#111" stroke-width="1.4"/>
          <line x1="65" y1="190" x2="140" y2="130" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
          <line x1="140" y1="130" x2="290" y2="130" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
          <!-- Edges to V(177.5, 28) -->
          <line x1="177.5" y1="28" x2="65" y2="190" stroke="#111" stroke-width="1.4"/>
          <line x1="177.5" y1="28" x2="215" y2="190" stroke="#111" stroke-width="1.4"/>
          <line x1="177.5" y1="28" x2="290" y2="130" stroke="#111" stroke-width="1.4"/>
          <line x1="177.5" y1="28" x2="140" y2="130" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
          <!-- Height VO and slant height VM -->
          <line x1="177.5" y1="28" x2="177.5" y2="160" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
          <line x1="177.5" y1="28" x2="140" y2="190" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
          <!-- Labels -->
          <text x="173" y="20">V</text>
          <text x="50" y="195">A</text>
          <text x="135" y="206">M</text>
          <text x="218" y="203">B</text>
          <text x="296" y="134">C</text>
          <text x="125" y="132">D</text>
          <text x="182" y="164">O</text>
          <text x="262" y="172" font-size="12">230 m</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Muestre que</strong> la longitud de $\\text{VM}$ es $186$ metros, aproximada con tres cifras significativas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> la altura de la pirámide, $\\text{VO}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el volumen de la pirámide.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Escriba</strong> su respuesta del apartado (c) en la forma $a \\times 10^k$, donde $1 \\le a < 10$ y $k \\in \\mathbb{Z}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Ahmad es un guía turístico en la Gran Pirámide de Guiza. Afirma que la cantidad de piedra utilizada para construir la pirámide podría servir para construir un muro de $5$ metros de altura y $1$ metro de ancho que se extendiera desde París hasta Ámsterdam, ciudades separadas por $430\\text{ km}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Determine</strong> si la afirmación de Ahmad es correcta. Dé una razón.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>A Ahmad y a sus amigos les gusta sentarse en la sombra de la pirámide, $\\text{ABW}$, para refrescarse. A media tarde, $\\text{BW} = 160\\text{ m}$ y el ángulo $\\text{ABW} = 15^\\circ$.</p>

      <div class="diagrama-centro">
        <svg width="360" height="215" viewBox="0 0 360 215" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="13">
          <text x="235" y="18" font-family="Arial, sans-serif" font-size="11" font-weight="bold">el diagrama no está a escala</text>
          <!-- Shaded shadow ABW -->
          <polygon points="75,155 215,155 65,195" fill="#cbd5e1" stroke="#111" stroke-width="1.3"/>
          <!-- Base ABCD -->
          <line x1="215" y1="155" x2="290" y2="100" stroke="#111" stroke-width="1.4"/>
          <line x1="75" y1="155" x2="150" y2="100" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
          <line x1="150" y1="100" x2="290" y2="100" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
          <!-- Edges to V(182, 24) -->
          <line x1="182" y1="24" x2="75" y2="155" stroke="#111" stroke-width="1.4"/>
          <line x1="182" y1="24" x2="215" y2="155" stroke="#111" stroke-width="1.4"/>
          <line x1="182" y1="24" x2="290" y2="100" stroke="#111" stroke-width="1.4"/>
          <line x1="182" y1="24" x2="150" y2="100" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
          <!-- Labels -->
          <text x="178" y="18">V</text>
          <text x="59" y="158">A</text>
          <text x="58" y="210">W</text>
          <text x="219" y="166">B</text>
          <text x="295" y="104">C</text>
          <text x="135" y="102">D</text>
          <text x="130" y="192" font-size="12">160 m</text>
          <text x="260" y="142" font-size="12">230 m</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) (i) <strong>Calcule</strong> la longitud de $\\text{AW}$ a media tarde.</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Calcule</strong> el área de la sombra, $\\text{ABW}$, a media tarde.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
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
