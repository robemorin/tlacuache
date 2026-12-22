import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Volumen de prisma compuesto, área y regla del coseno en granero",
    tipo: 1,
    puntos: 18,
    traza: "2018MAYStudiesSL02-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El granjero Brown ha construido un nuevo granero sobre un terreno horizontal en su granja. El granero tiene una base en forma de ortoedro y un techo en forma de prisma triangular, tal como se muestra en el diagrama.</p>

      <div class="diagrama-centro">
        <div class="sin-escala">diagrama sin escala</div>
        <svg width="420" height="270" viewBox="0 0 420 270" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="13">
          <!-- Coordenadas 3D proyectadas:
               B=(70,225), C=(215,225), A=(70,125), D=(215,125)
               H=(185,170), K=(330,170), G=(185,70), L=(330,70)
               E=(110,85), F=(225,30) -->
          <!-- Aristas ocultas (discontinuas) -->
          <line x1="70" y1="225" x2="185" y2="170" stroke="#111" stroke-width="1.2" stroke-dasharray="5,5"/>
          <line x1="185" y1="170" x2="330" y2="170" stroke="#111" stroke-width="1.2" stroke-dasharray="5,5"/>
          <line x1="185" y1="170" x2="185" y2="70" stroke="#111" stroke-width="1.2" stroke-dasharray="5,5"/>
          <line x1="70" y1="125" x2="185" y2="70" stroke="#111" stroke-width="1.2" stroke-dasharray="5,5"/>
          <line x1="185" y1="70" x2="330" y2="70" stroke="#111" stroke-width="1.2" stroke-dasharray="5,5"/>
          <line x1="185" y1="70" x2="225" y2="30" stroke="#111" stroke-width="1.2" stroke-dasharray="5,5"/>
          <!-- Aristas visibles (sólidas) -->
          <polygon points="70,125 215,125 215,225 70,225" fill="none" stroke="#111" stroke-width="1.5"/>
          <line x1="215" y1="225" x2="330" y2="170" stroke="#111" stroke-width="1.5"/>
          <line x1="330" y1="170" x2="330" y2="70" stroke="#111" stroke-width="1.5"/>
          <line x1="215" y1="125" x2="330" y2="70" stroke="#111" stroke-width="1.5"/>
          <!-- Techo visible -->
          <line x1="70" y1="125" x2="110" y2="85" stroke="#111" stroke-width="1.5"/>
          <line x1="110" y1="85" x2="215" y2="125" stroke="#111" stroke-width="1.5"/>
          <line x1="110" y1="85" x2="225" y2="30" stroke="#111" stroke-width="1.5"/>
          <line x1="225" y1="30" x2="330" y2="70" stroke="#111" stroke-width="1.5"/>
          <!-- Arco ángulo 15° en D -->
          <path d="M 183 125 A 32 32 0 0 1 186 114" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="163" y="122" font-size="12">15°</text>
          <!-- Etiquetas vértices -->
          <text x="55" y="129">A</text>
          <text x="55" y="232">B</text>
          <text x="214" y="242">C</text>
          <text x="221" y="135">D</text>
          <text x="97" y="81">E</text>
          <text x="223" y="23">F</text>
          <text x="190" y="83">G</text>
          <text x="190" y="166">H</text>
          <text x="336" y="175">K</text>
          <text x="336" y="74">L</text>
          <!-- Medidas -->
          <text x="54" y="180">5</text>
          <text x="135" y="242">10</text>
          <text x="282" y="210">16</text>
          <text x="155" y="99">7</text>
        </svg>
      </div>

      <p>El ortoedro tiene un ancho de $10\\text{ m}$, un largo de $16\\text{ m}$ y una altura de $5\\text{ m}$.<br>
      El techo tiene dos caras inclinadas y dos caras verticales e idénticas, $\\text{ADE}$ y $\\text{GLF}$.<br>
      La cara $\\text{DEFL}$ está inclinada a un ángulo de $15^\\circ$ respecto a la horizontal y $\\text{ED} = 7\\text{ m}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> el área del triángulo $\\text{EAD}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el volumen <strong>total</strong> del granero.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p style="margin-top: 14px;">El techo se construyó utilizando soportes metálicos. Cada soporte está hecho con <strong>cinco</strong> barras de metal $\\text{AE}$, $\\text{ED}$, $\\text{AD}$, $\\text{EM}$ y $\\text{MN}$, cuyo diseño se muestra en el siguiente diagrama.</p>

      <div class="diagrama-centro">
        <div class="sin-escala">diagrama sin escala</div>
        <svg width="420" height="175" viewBox="0 0 420 175" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="13">
          <!-- A=(60,130), D=(360,130), M=(210,130), E=(145,40) -->
          <!-- Vector ED = (215, 90), longitud ≈ 233.1 -->
          <!-- Proyección de M=(210,130) sobre ED: t = ((210-145)*215 + (130-40)*90)/54325 = (13975+8100)/54325 ≈ 0.40635 -->
          <!-- N = (145 + 0.40635*215, 40 + 0.40635*90) = (232.4, 76.6) -->
          <polygon points="60,130 360,130 145,40" fill="none" stroke="#111" stroke-width="1.5"/>
          <line x1="145" y1="40" x2="210" y2="130" stroke="#111" stroke-width="1.3"/>
          <line x1="210" y1="130" x2="232.4" y2="76.6" stroke="#111" stroke-width="1.3"/>
          <!-- Ángulo recto en N -->
          <polyline points="223.2,72.7 219.3,81.9 228.5,85.8" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Arco 15° en D -->
          <path d="M 308 130 A 52 52 0 0 1 312 110" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="316" y="125" font-size="12">15°</text>
          <!-- Cotas -->
          <!-- Cota 10 abajo -->
          <line x1="60" y1="152" x2="360" y2="152" stroke="#111" stroke-width="1"/>
          <polygon points="60,152 67,149 67,155" fill="#111"/>
          <polygon points="360,152 353,149 353,155" fill="#111"/>
          <text x="203" y="168">10</text>
          <!-- Cota 7 arriba de ED -->
          <line x1="152" y1="24" x2="367" y2="114" stroke="#111" stroke-width="1"/>
          <polygon points="152,24 160,24 157,30" fill="#111"/>
          <polygon points="367,114 359,114 362,108" fill="#111"/>
          <text x="266" y="65">7</text>
          <!-- Etiquetas -->
          <text x="45" y="135">A</text>
          <text x="366" y="135">D</text>
          <text x="204" y="146">M</text>
          <text x="137" y="34">E</text>
          <text x="234" y="71">N</text>
        </svg>
      </div>

      <p>$\\text{ED} = 7\\text{ m}$, $\\text{AD} = 10\\text{ m}$ y el ángulo $\\text{ADE} = 15^\\circ$.<br>
      $\\text{M}$ es el punto medio de $\\text{AD}$.<br>
      $\\text{N}$ es el punto sobre $\\text{ED}$ tal que $\\text{MN}$ es perpendicular a $\\text{ED}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Calcule</strong> la longitud de $\\text{MN}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Calcule</strong> la longitud de $\\text{AE}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>El granjero Brown cree que $\\text{N}$ es el punto medio de $\\text{ED}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Muestre que</strong> el granjero Brown está equivocado.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Calcule</strong> la longitud <strong>total</strong> de metal necesaria para un soporte.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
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
