import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.2. Cálculo diferencial",
    seccion: "5.2.2. La derivada como gradiente y tasa de cambio instantánea",
    titulo: "Gráficas de desplazamiento, velocidad y aceleración",
    tipo: 1,
    puntos: 6,
    traza: "2009MAYMSL01-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama muestra las gráficas del <strong>desplazamiento</strong>, la <strong>velocidad</strong> y la <strong>aceleración</strong> de un objeto en movimiento en función del tiempo, $t$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="460" height="250" viewBox="0 0 460 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráficas A, B y C de desplazamiento, velocidad y aceleración en función del tiempo">
          <!-- Cuadrícula: x de 0 a 7 (paso 50px, origen en x=60), y de -2 a 5 (paso 30px, origen en y=170) -->
          <g stroke="#cbd5e1" stroke-width="0.8">
            <line x1="60" y1="20" x2="410" y2="20"/>
            <line x1="60" y1="50" x2="410" y2="50"/>
            <line x1="60" y1="80" x2="410" y2="80"/>
            <line x1="60" y1="110" x2="410" y2="110"/>
            <line x1="60" y1="140" x2="410" y2="140"/>
            <line x1="60" y1="200" x2="410" y2="200"/>
            <line x1="60" y1="230" x2="410" y2="230"/>
            <line x1="110" y1="20" x2="110" y2="230"/>
            <line x1="160" y1="20" x2="160" y2="230"/>
            <line x1="210" y1="20" x2="210" y2="230"/>
            <line x1="260" y1="20" x2="260" y2="230"/>
            <line x1="310" y1="20" x2="310" y2="230"/>
            <line x1="360" y1="20" x2="360" y2="230"/>
            <line x1="410" y1="20" x2="410" y2="230"/>
          </g>
          <!-- Ejes -->
          <g stroke="#111" stroke-width="1.4">
            <line x1="60" y1="230" x2="60" y2="14"/>
            <polygon points="60,10 56,18 64,18" fill="#111"/>
            <line x1="60" y1="170" x2="424" y2="170"/>
            <polygon points="428,170 420,166 420,174" fill="#111"/>
          </g>
          <!-- Marcas en el eje t -->
          <g stroke="#111" stroke-width="1.2">
            <line x1="110" y1="166" x2="110" y2="170"/>
            <line x1="160" y1="166" x2="160" y2="170"/>
            <line x1="210" y1="166" x2="210" y2="170"/>
            <line x1="260" y1="166" x2="260" y2="170"/>
            <line x1="310" y1="166" x2="310" y2="170"/>
            <line x1="360" y1="166" x2="360" y2="170"/>
            <line x1="410" y1="166" x2="410" y2="170"/>
          </g>
          <!-- Etiquetas de ejes -->
          <g font-family="Georgia, serif" font-size="12" fill="#111">
            <text x="52" y="182">0</text>
            <text x="107" y="184">1</text>
            <text x="157" y="184">2</text>
            <text x="207" y="184">3</text>
            <text x="257" y="184">4</text>
            <text x="307" y="184">5</text>
            <text x="357" y="184">6</text>
            <text x="407" y="184">7</text>
            <text x="53" y="13" font-style="italic">y</text>
            <text x="431" y="175" font-style="italic">t</text>
            <text x="235" y="246" text-anchor="middle" font-family="Arial, sans-serif" font-size="11">tiempo</text>
            <text x="24" y="125" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" transform="rotate(-90 24 125)">movimiento</text>
          </g>
          <!-- Gráfica A (desplazamiento): s(t) = 0.55*(-t^3/3 + 3t^2 - 5t), escala x=60+50t, y=170-30*s -->
          <path d="M 60,170 C 77,196 93,208.5 110,208.5 C 127,208.5 143,196 160,178.3 C 177,160.5 193,139 210,120.5 C 227,102 243,80.5 260,62.8 C 277,45 293,32.5 310,32.5 C 327,32.5 343,45 360,71 C 377,97 393,144 410,208.5"
                fill="none" stroke="#111" stroke-width="1.8"/>
          <!-- Gráfica C (velocidad): v(t) = 0.55*(-t^2 + 6t - 5), raíces en t=1 y t=5, vértice en (3, 2.2) -> y=104 -->
          <path d="M 70,228 Q 210,-20 350,228"
                fill="none" stroke="#111" stroke-width="1.8"/>
          <!-- Gráfica B (aceleración): a(t) = 0.55*(-2t + 6), (0, 3.3)->y=71, (3,0)->y=170, (4.8,-2.0)->y=229 -->
          <line x1="60" y1="71" x2="300" y2="229" stroke="#111" stroke-width="1.8"/>
          <!-- Etiquetas de curvas -->
          <g font-family="Georgia, serif" font-size="11" fill="#111">
            <text x="276" y="46" transform="rotate(-38 276 46)">gráfica A</text>
            <text x="262" y="114" transform="rotate(34 262 114)">gráfica C</text>
            <text x="268" y="201" transform="rotate(33 268 201)">gráfica B</text>
          </g>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Complete</strong> la siguiente tabla indicando qué gráfica (A, B o C) corresponde a cada función.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <table class="ib-table">
        <thead>
          <tr>
            <th>Función</th>
            <th>Gráfica</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>desplazamiento</td>
            <td style="width:120px;">&nbsp;</td>
          </tr>
          <tr>
            <td>aceleración</td>
            <td>&nbsp;</td>
          </tr>
        </tbody>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> el valor de $t$ cuando la velocidad es máxima.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="5" color="gray" alto="28"></tlacuache-renglon>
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
