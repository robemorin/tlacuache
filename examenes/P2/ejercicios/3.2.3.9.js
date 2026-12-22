import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Reglas del seno y coseno, área y posición respecto a círculo",
    tipo: 1,
    puntos: 15,
    traza: "2020NOVStudiesSL02-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Utilizando un <em>software</em> de geometría, Pedro dibuja el cuadrilátero $\\text{ABCD}$. $\\text{AB} = 8\\text{ cm}$ y $\\text{CD} = 9\\text{ cm}$. El ángulo $\\text{BAD} = 51.5^\\circ$ y el ángulo $\\text{ADB} = 52.5^\\circ$. Todos estos datos se muestran en la siguiente figura.
      </p>

      <div class="diagrama-centro">
        <div class="figura-nota">la figura no está dibujada a escala</div>
        <svg width="360" height="215" viewBox="0 0 360 215" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif;">
          <!-- A=(70,195), D=(245,195), B=(148,78), C=(278,24), E=(196.5,136.5) -->
          <polygon points="70,195 148,78 278,24 245,195" fill="none" stroke="#111" stroke-width="1.4"/>
          <line x1="148" y1="78" x2="245" y2="195" stroke="#111" stroke-width="1.3"/>
          <!-- Punto E -->
          <circle cx="196.5" cy="136.5" r="2.8" fill="#111"/>
          <!-- Arcos de ángulos -->
          <path d="M 108,195 A 38,38 0 0,0 91,163" fill="none" stroke="#111" stroke-width="1"/>
          <path d="M 205,195 A 40,40 0 0,1 219,164" fill="none" stroke="#111" stroke-width="1"/>
          <!-- Etiquetas vértices -->
          <text x="55" y="202" font-size="14">A</text>
          <text x="138" y="72" font-size="14">B</text>
          <text x="282" y="22" font-size="14">C</text>
          <text x="250" y="205" font-size="14">D</text>
          <text x="180" y="148" font-size="14">E</text>
          <!-- Medidas -->
          <text x="95" y="132" font-size="14">8</text>
          <text x="268" y="116" font-size="14">9</text>
          <text x="76" y="190" font-size="12.5">51.5°</text>
          <text x="206" y="190" font-size="12.5">52.5°</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> la longitud de $\\text{BD}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>$\\text{CE} = 7\\text{ cm}$, donde el punto $\\text{E}$ es el punto medio de $\\text{BD}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Muestre que</strong> el ángulo $\\text{EDC} = 48.0^\\circ$, redondeando a tres cifras significativas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Calcule</strong> el área del triángulo $\\text{BDC}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Pedro dibuja un círculo, cuyo centro es el punto $\\text{E}$ y que pasa por el punto $\\text{C}$. En la siguiente figura se muestra una parte de este círculo.</p>

      <div class="diagrama-centro">
        <div class="figura-nota">la figura no está dibujada a escala</div>
        <svg width="380" height="235" viewBox="0 0 380 235" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif;">
          <!-- A=(70,200), D=(245,200), B=(148,83), C=(278,29), E=(196.5,141.5), R=EC≈139 -->
          <!-- Arco punteado centrado en E=(196.5,141.5) con radio 139 pasando por C=(278,29) -->
          <path d="M 96,45 A 139,139 0 0,1 304,230" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="6,5"/>
          <polygon points="70,200 148,83 278,29 245,200" fill="none" stroke="#111" stroke-width="1.4"/>
          <line x1="148" y1="83" x2="245" y2="200" stroke="#111" stroke-width="1.3"/>
          <circle cx="196.5" cy="141.5" r="2.8" fill="#111"/>
          <path d="M 108,200 A 38,38 0 0,0 91,168" fill="none" stroke="#111" stroke-width="1"/>
          <path d="M 205,200 A 40,40 0 0,1 219,169" fill="none" stroke="#111" stroke-width="1"/>
          <text x="55" y="207" font-size="14">A</text>
          <text x="138" y="77" font-size="14">B</text>
          <text x="283" y="26" font-size="14">C</text>
          <text x="250" y="210" font-size="14">D</text>
          <text x="180" y="153" font-size="14">E</text>
          <text x="95" y="137" font-size="14">8</text>
          <text x="268" y="121" font-size="14">9</text>
          <text x="76" y="195" font-size="12.5">51.5°</text>
          <text x="206" y="195" font-size="12.5">52.5°</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Muestre que</strong> el punto $\\text{A}$ se encuentra fuera del círculo. <strong>Justifique</strong> su razonamiento.</div>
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
