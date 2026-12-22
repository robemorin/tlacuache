import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Área de segmentos circulares y diseño de logotipo",
    tipo: 1,
    puntos: 6,
    traza: "2022MAYAASL02-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 6]</div>
    </div>

    <p><strong>${i}.</strong> Una empresa está diseñando un nuevo logotipo. El logotipo se crea eliminando dos segmentos circulares iguales de un rectángulo, como se muestra en el siguiente diagrama.</p>

    <div class="figura-nota">la figura no está dibujada a escala</div>
    <div class="figura-box">
      <svg width="220" height="170" viewBox="0 0 220 170" xmlns="http://www.w3.org/2000/svg">
        <!-- Logotipo gris: rectángulo de 120x150 sin los dos segmentos laterales -->
        <path d="M 50,10 L 170,10 L 170,30 A 65,65 0 0 0 170,140 L 170,160 L 50,160 L 50,140 A 65,65 0 0 0 50,30 Z"
              fill="#b8bcc2" stroke="#111" stroke-width="1.5"/>
      </svg>
    </div>

    <p>
      El rectángulo mide $5\\,\\text{cm}$ por $4\\,\\text{cm}$. Los puntos $\\text{A}$ y $\\text{B}$ están situados en una circunferencia de centro $\\text{O}$ y radio $2\\,\\text{cm}$, tal que $\\text{A}\\widehat{\\text{O}}\\text{B} = \\theta$, donde $0 < \\theta < \\pi$. Esta información se muestra en el siguiente diagrama.
    </p>

    <div class="figura-nota">la figura no está dibujada a escala</div>
    <div class="figura-box">
      <svg width="280" height="210" viewBox="0 0 280 210" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="13">
        <!-- Rectángulo -->
        <rect x="85" y="30" width="120" height="150" fill="none" stroke="#111" stroke-width="1.4"/>
        <!-- Segmento circular izquierdo sombreado -->
        <path d="M 85,50 A 65,65 0 0 1 85,160 Z" fill="#b8bcc2" stroke="#111" stroke-width="1.6"/>
        <!-- Cuerda AB punteada -->
        <line x1="85" y1="50" x2="85" y2="160" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
        <!-- Segmento circular derecho sombreado -->
        <path d="M 205,50 A 65,65 0 0 0 205,160 Z" fill="#b8bcc2" stroke="#111" stroke-width="1.2"/>
        <line x1="205" y1="50" x2="205" y2="160" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
        <!-- Centro O y radios OA, OB -->
        <line x1="48" y1="105" x2="85" y2="50" stroke="#111" stroke-width="1.3"/>
        <line x1="48" y1="105" x2="85" y2="160" stroke="#111" stroke-width="1.3"/>
        <!-- Arco del ángulo theta -->
        <path d="M 60,87 A 22,22 0 0 1 60,123" fill="none" stroke="#111" stroke-width="1.1"/>
        <!-- Etiquetas -->
        <text x="33" y="109">O</text>
        <text x="72" y="48">A</text>
        <text x="72" y="168">B</text>
        <text x="53" y="77">2</text>
        <text x="64" y="109" font-style="italic">&theta;</text>
        <!-- Cota superior 4 -->
        <line x1="85" y1="18" x2="205" y2="18" stroke="#111" stroke-width="1"/>
        <polygon points="85,18 91,15 91,21" fill="#111"/>
        <polygon points="205,18 199,15 199,21" fill="#111"/>
        <text x="141" y="13">4</text>
        <!-- Cota derecha 5 -->
        <line x1="222" y1="30" x2="222" y2="180" stroke="#111" stroke-width="1"/>
        <polygon points="222,30 219,36 225,36" fill="#111"/>
        <polygon points="222,180 219,174 225,174" fill="#111"/>
        <text x="230" y="109">5</text>
      </svg>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span><strong>Halle</strong> el área de uno de los segmentos sombreados en función de $\\theta$.</div>
      <div class="puntos">[3]</div>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span>Sabiendo que el área del logotipo es $13.4\\,\\text{cm}^2$, <strong>halle</strong> el valor de $\\theta$.</div>
      <div class="puntos">[3]</div>
    </div>

    <div class="respuesta-box respuesta-pagina-aparte">
      <div class="continuacion-label">(Continuación pregunta 3)</div>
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
