import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Regla del seno, coseno y área de sector circular",
    tipo: 1,
    puntos: 13,
    traza: "2009NOVMSL02-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner" style="margin-top:0;">
        <h3>SECCIÓN B</h3>
        <p><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en las hojas de respuestas provistas. Empiece una página nueva para cada respuesta.</p>
      </div>
      <p>La siguiente figura muestra un círculo de centro $\\text{O}$ y radio $4\\text{ cm}$.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="460" height="195" viewBox="0 0 460 195" xmlns="http://www.w3.org/2000/svg">
          <!-- Círculo centro O(310, 105), radio 78 -->
          <circle cx="310" cy="105" r="78" fill="none" stroke="#111" stroke-width="1.4"/>
          <!-- Línea horizontal D(55, 105) -> C(232, 105) -> O(310, 105) -> borde derecho (388, 105) -->
          <line x1="55" y1="105" x2="388" y2="105" stroke="#111" stroke-width="1.3"/>
          <!-- Punto A sobre el círculo a ángulo 0.8 rad desde OC (izquierda): x = 310 - 78*cos(0.8) = 255.65, y = 105 - 78*sin(0.8) = 49.05 -->
          <!-- Segmento OA -->
          <line x1="310" y1="105" x2="255.65" y2="49.05" stroke="#111" stroke-width="1.3"/>
          <!-- Segmento DA -->
          <line x1="55" y1="105" x2="255.65" y2="49.05" stroke="#111" stroke-width="1.3"/>
          <!-- Arco ángulo 0.3 en D -->
          <path d="M 125 105 A 70 70 0 0 0 122.4 86.2" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Arco ángulo 0.8 en O -->
          <path d="M 276 105 A 34 34 0 0 1 286.3 80.6" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Etiquetas -->
          <text x="50" y="122" font-family="Georgia, serif" font-size="14" fill="#111">D</text>
          <text x="218" y="122" font-family="Georgia, serif" font-size="14" fill="#111">C</text>
          <text x="305" y="122" font-family="Georgia, serif" font-size="14" fill="#111">O</text>
          <text x="243" y="44" font-family="Georgia, serif" font-size="14" fill="#111">A</text>
          <text x="224" y="79" font-family="Georgia, serif" font-size="14" fill="#111">B</text>
          <text x="95" y="101" font-family="Georgia, serif" font-size="13" fill="#111">0.3</text>
          <text x="279" y="100" font-family="Georgia, serif" font-size="13" fill="#111">0.8</text>
        </svg>
      </div>

      <p>Los puntos $\\text{A}$, $\\text{B}$ y $\\text{C}$ se encuentran sobre la circunferencia. El punto $\\text{D}$ se encuentra fuera del círculo, sobre $(\\text{OC})$. El ángulo $\\text{A}\\hat{\\text{D}}\\text{C} = 0.3$ radianes y el ángulo $\\text{A}\\hat{\\text{O}}\\text{C} = 0.8$ radianes.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $\\text{AD}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> $\\text{OD}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el área del sector circular $\\text{OABC}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> el área de la región $\\text{ABCD}$.</div>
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
