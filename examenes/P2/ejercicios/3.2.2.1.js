import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.2. Regla del seno",
    titulo: "Reglas del seno, coseno y longitud de arco en un parque",
    tipo: 1,
    puntos: 17,
    traza: "2023MAYAISL02-TZ2-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El diagrama muestra puntos en un parque vistos desde arriba, en un instante determinado.</p>
      <p>La distancia entre dos árboles, situados en los puntos $\\text{A}$ y $\\text{B}$, es $6.36\\text{ m}$.</p>
      <p>Odette está jugando al fútbol en el parque y se encuentra en el punto $\\text{O}$, tal que $\\text{A}\\hat{\\text{O}}\\text{B} = 10^\\circ$, $\\text{OA} = 25.9\\text{ m}$ y $\\text{O}\\hat{\\text{A}}\\text{B}$ es obtuso.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="360" height="190" viewBox="0 0 360 190" xmlns="http://www.w3.org/2000/svg">
          <line x1="80" y1="165" x2="220" y2="30" stroke="#111" stroke-width="1.5"/>
          <line x1="220" y1="30" x2="300" y2="30" stroke="#111" stroke-width="1.5"/>
          <line x1="80" y1="165" x2="300" y2="30" stroke="#111" stroke-width="1.5"/>
          <path d="M 118 128 A 52 52 0 0 1 124 138" fill="none" stroke="#111" stroke-width="1.2"/>
          <circle cx="80" cy="165" r="3" fill="#111"/>
          <circle cx="220" cy="30" r="3" fill="#111"/>
          <circle cx="300" cy="30" r="3" fill="#111"/>
          <text x="66" y="176" font-family="Georgia, serif" font-size="13">O</text>
          <text x="215" y="21" font-family="Georgia, serif" font-size="13">A</text>
          <text x="296" y="21" font-family="Georgia, serif" font-size="13">B</text>
          <text x="247" y="23" font-family="Georgia, serif" font-size="13">6.36</text>
          <text x="122" y="92" font-family="Georgia, serif" font-size="13">25.9</text>
          <text x="125" y="130" font-family="Georgia, serif" font-size="12">10°</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> la medida de $\\text{A}\\hat{\\text{B}}\\text{O}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el área del triángulo $\\text{AOB}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>El amigo de Odette, Khemil, se encuentra en el punto $\\text{K}$ tal que está a $12\\text{ m}$ de $\\text{A}$ y $\\text{K}\\hat{\\text{A}}\\text{B} = 45^\\circ$.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="360" height="190" viewBox="0 0 360 190" xmlns="http://www.w3.org/2000/svg">
          <line x1="80" y1="165" x2="220" y2="30" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
          <line x1="80" y1="165" x2="300" y2="30" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
          <line x1="220" y1="30" x2="300" y2="30" stroke="#111" stroke-width="1.5"/>
          <line x1="220" y1="30" x2="285" y2="115" stroke="#111" stroke-width="1.5"/>
          <line x1="300" y1="30" x2="285" y2="115" stroke="#111" stroke-width="1.5"/>
          <path d="M 118 128 A 52 52 0 0 1 124 138" fill="none" stroke="#111" stroke-width="1.2"/>
          <path d="M 248 30 A 28 28 0 0 1 237 52" fill="none" stroke="#111" stroke-width="1.2"/>
          <circle cx="80" cy="165" r="3" fill="#111"/>
          <circle cx="220" cy="30" r="3" fill="#111"/>
          <circle cx="300" cy="30" r="3" fill="#111"/>
          <circle cx="285" cy="115" r="3" fill="#111"/>
          <text x="66" y="176" font-family="Georgia, serif" font-size="13">O</text>
          <text x="215" y="21" font-family="Georgia, serif" font-size="13">A</text>
          <text x="296" y="21" font-family="Georgia, serif" font-size="13">B</text>
          <text x="284" y="131" font-family="Georgia, serif" font-size="13">K</text>
          <text x="247" y="23" font-family="Georgia, serif" font-size="13">6.36</text>
          <text x="122" y="92" font-family="Georgia, serif" font-size="13">25.9</text>
          <text x="125" y="130" font-family="Georgia, serif" font-size="12">10°</text>
          <text x="242" y="45" font-family="Georgia, serif" font-size="12">45°</text>
          <text x="235" y="84" font-family="Georgia, serif" font-size="13">12</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Calcule</strong> la distancia de Khemil a $\\text{B}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>$\\text{XY}$ es un camino semicircular en el parque con centro en $\\text{A}$, tal que $\\text{K}\\hat{\\text{A}}\\text{Y} = 45^\\circ$. Khemil se encuentra sobre el camino y el balón de fútbol de Odette está en el punto $\\text{X}$. Esto se muestra en el siguiente diagrama.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="360" height="190" viewBox="0 0 360 190" xmlns="http://www.w3.org/2000/svg">
          <line x1="95" y1="35" x2="305" y2="35" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/>
          <path d="M 110 35 A 90 90 0 0 0 290 35" fill="none" stroke="#111" stroke-width="1.6"/>
          <line x1="200" y1="35" x2="80" y2="165" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
          <line x1="200" y1="35" x2="256" y2="106" stroke="#111" stroke-width="1.5"/>
          <path d="M 225 35 A 25 25 0 0 1 216 55" fill="none" stroke="#111" stroke-width="1.2"/>
          <circle cx="110" cy="35" r="3" fill="#111"/>
          <circle cx="200" cy="35" r="3" fill="#111"/>
          <circle cx="290" cy="35" r="3" fill="#111"/>
          <circle cx="256" cy="106" r="3" fill="#111"/>
          <circle cx="80" cy="165" r="3" fill="#111"/>
          <text x="105" y="25" font-family="Georgia, serif" font-size="13">X</text>
          <text x="195" y="25" font-family="Georgia, serif" font-size="13">A</text>
          <text x="285" y="25" font-family="Georgia, serif" font-size="13">Y</text>
          <text x="260" y="118" font-family="Georgia, serif" font-size="13">K</text>
          <text x="68" y="177" font-family="Georgia, serif" font-size="13">O</text>
          <text x="220" y="50" font-family="Georgia, serif" font-size="12">45°</text>
          <text x="214" y="84" font-family="Georgia, serif" font-size="13">12</text>
        </svg>
      </div>

      <p>La longitud $\\text{KX} = 22.2\\text{ m}$, $\\text{K}\\hat{\\text{O}}\\text{X} = 53.8^\\circ$ y $\\text{O}\\hat{\\text{K}}\\text{X} = 51.1^\\circ$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> si Odette o Khemil está más cerca del balón de fútbol.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>Khemil corre a lo largo del camino semicircular para recoger el balón.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Calcule</strong> la distancia que corre Khemil.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
