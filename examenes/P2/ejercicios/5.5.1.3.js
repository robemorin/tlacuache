import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.5. Métodos numéricos",
    seccion: "5.5.1. Regla del trapecio para aproximación de áreas",
    titulo: "Regla del trapecio, integral y error en ala de avión",
    tipo: 1,
    puntos: 12,
    traza: "2023NOVAISL02-TZ2-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Gabriel está investigando la forma de las alas de un avión a escala. A continuación se muestra una sección transversal de una de las alas, graficada en un sistema de ejes coordenados.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="460" height="190" viewBox="0 0 460 190" xmlns="http://www.w3.org/2000/svg">
          <!-- Shaded upper wing region: y = 2*sqrt(x) - x/5 + 1 for 0<=x<=100 -->
          <!-- Origin at (65, 110). Scale: x -> 65 + 3.4*x, y -> 110 - 7*y -->
          <path d="M 65 110 L 65 103
                   C 72 82, 105 68, 150 68
                   C 210 68, 310 82, 405 103
                   L 405 110 Z"
                fill="#b0b0b0" stroke="#111" stroke-width="1.4"/>
          <!-- Lower wing profile below x-axis -->
          <path d="M 65 110 C 85 130, 210 132, 405 110"
                fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Axes -->
          <line x1="65" y1="178" x2="65" y2="20" stroke="#111" stroke-width="1.3"/>
          <polyline points="61,27 65,18 69,27" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="65" y1="110" x2="430" y2="110" stroke="#111" stroke-width="1.3"/>
          <polyline points="423,106 432,110 423,114" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Y ticks: 10 (y=40), 5 (y=75), 0 (y=110), -5 (y=145), -10 (y=180->176) -->
          <line x1="60" y1="40" x2="65" y2="40" stroke="#111" stroke-width="1.2"/>
          <line x1="60" y1="75" x2="65" y2="75" stroke="#111" stroke-width="1.2"/>
          <line x1="60" y1="145" x2="65" y2="145" stroke="#111" stroke-width="1.2"/>
          <line x1="60" y1="176" x2="65" y2="176" stroke="#111" stroke-width="1.2"/>
          <!-- X tick: 100 (x=405) -->
          <line x1="405" y1="110" x2="405" y2="116" stroke="#111" stroke-width="1.2"/>
          <!-- Labels -->
          <text x="56" y="44" text-anchor="end" font-family="Georgia, serif" font-size="13">10</text>
          <text x="56" y="79" text-anchor="end" font-family="Georgia, serif" font-size="13">5</text>
          <text x="56" y="114" text-anchor="end" font-family="Georgia, serif" font-size="13">0</text>
          <text x="56" y="149" text-anchor="end" font-family="Georgia, serif" font-size="13">-5</text>
          <text x="56" y="180" text-anchor="end" font-family="Georgia, serif" font-size="13">-10</text>
          <text x="405" y="132" text-anchor="middle" font-family="Georgia, serif" font-size="13">100</text>
          <text x="61" y="15" text-anchor="end" font-family="Georgia, serif" font-style="italic" font-size="14">y</text>
          <text x="438" y="115" text-anchor="start" font-family="Georgia, serif" font-style="italic" font-size="14">x</text>
        </svg>
      </div>
      <p>La parte sombreada de la sección transversal es el área comprendida entre el eje $x$ y la curva de ecuación</p>
      $$y = 2\\sqrt{x} - \\frac{x}{5} + 1, \\quad \\text{para } 0 \\le x \\le 100$$
      <p>donde $x$ es la distancia, en $\\text{cm}$, desde la parte delantera del ala y $y$ es la altura, en $\\text{cm}$, por encima del eje horizontal que atraviesa el ala, como se muestra en el diagrama.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> los valores de $a$, $b$ y $c$ que se muestran en la tabla.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <table class="ib-table">
        <tr>
          <th>$x$ (cm)</th>
          <td>$0$</td>
          <td>$25$</td>
          <td>$50$</td>
          <td>$75$</td>
          <td>$100$</td>
        </tr>
        <tr>
          <th>$y$ (cm)</th>
          <td>$1$</td>
          <td>$a$</td>
          <td>$b$</td>
          <td>$c$</td>
          <td>$1$</td>
        </tr>
      </table>

      <p>Gabriel utiliza la regla del trapecio con cuatro intervalos para estimar el área sombreada de la sección transversal del ala.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la estimación de Gabriel del área sombreada de la sección transversal.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c)
          <div class="subapartado">(i) <strong>Escriba</strong> la integral que Gabriel puede utilizar para hallar el área exacta de la parte sombreada de la sección transversal.</div>
          <div class="subapartado">(ii) <strong>A partir de lo anterior</strong>, utilice su calculadora de pantalla gráfica para <strong>hallar</strong> el área de la parte sombreada de la sección transversal. Dé su respuesta redondeada a un decimal.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Calcule</strong> el porcentaje de error de la estimación de Gabriel en el apartado (b).</div>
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
