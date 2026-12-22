import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.5. Métodos numéricos",
    seccion: "5.5.1. Regla del trapecio para aproximación de áreas",
    titulo: "Regla del trapecio, integral y error en aspa de hélice",
    tipo: 1,
    puntos: 12,
    traza: "2023NOVAISL02-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Jan está investigando la forma de las aspas de la hélice de un helicóptero a escala. A continuación se muestra una sección transversal de una de las aspas, representada sobre ejes de coordenadas.
      </p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="460" height="200" viewBox="0 0 460 200" xmlns="http://www.w3.org/2000/svg" font-family="Arial, Helvetica, sans-serif" font-size="12">
          <!-- Región sombreada bajo y = 4*sqrt(x) - x/2 + 1 para x in [0, 64] -->
          <!-- Mapeo: x_svg = 50 + x * 5.8, y_svg = 120 - y * 8 -->
          <path d="M 50,120
                   L 50,112
                   L 55.8,84
                   L 61.6,72.9
                   L 73.2,64
                   L 96.4,54.5
                   L 142.8,48
                   L 189.2,52.8
                   L 235.6,59.0
                   L 282.0,67.9
                   L 328.4,82.3
                   L 374.8,96.5
                   L 421.2,112
                   L 421.2,120 Z"
                fill="#b0b0b0" stroke="none"/>
          <!-- Curva superior -->
          <path d="M 50,112
                   C 55,68 95,48 142.8,48
                   C 210,48 320,76 421.2,112"
                fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Curva inferior ilustrativa del aspa -->
          <path d="M 50,120
                   C 75,142 180,145 421.2,120"
                fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Eje y -->
          <line x1="50" y1="185" x2="50" y2="20" stroke="#111" stroke-width="1.2"/>
          <polyline points="46,27 50,19 54,27" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Eje x -->
          <line x1="50" y1="120" x2="442" y2="120" stroke="#111" stroke-width="1.2"/>
          <polyline points="435,116 443,120 435,124" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Marcas eje y -->
          <line x1="45" y1="40" x2="50" y2="40" stroke="#111" stroke-width="1"/>
          <text x="41" y="44" text-anchor="end">10</text>
          <line x1="45" y1="80" x2="50" y2="80" stroke="#111" stroke-width="1"/>
          <text x="41" y="84" text-anchor="end">5</text>
          <text x="41" y="124" text-anchor="end">0</text>
          <line x1="45" y1="160" x2="50" y2="160" stroke="#111" stroke-width="1"/>
          <text x="41" y="164" text-anchor="end">−5</text>
          <line x1="45" y1="184" x2="50" y2="184" stroke="#111" stroke-width="1"/>
          <text x="41" y="188" text-anchor="end">−10</text>
          <!-- Marca x = 64 -->
          <line x1="421.2" y1="120" x2="421.2" y2="126" stroke="#111" stroke-width="1"/>
          <text x="421.2" y="139" text-anchor="middle">64</text>
          <!-- Etiquetas ejes -->
          <text x="43" y="22" font-style="italic" font-size="13">y</text>
          <text x="446" y="124" font-style="italic" font-size="13">x</text>
        </svg>
      </div>

      <p>
        La parte sombreada de la sección transversal es el área comprendida entre el eje $x$ y la curva de ecuación
      </p>
      <p style="text-align:center;">
        $$y = 4\\sqrt{x} - \\frac{x}{2} + 1, \\quad \\text{para } 0 \\le x \\le 64$$
      </p>
      <p>
        donde $x$ es la distancia, en mm, desde el borde del aspa e $y$ es la altura, en mm, por encima del eje horizontal que atraviesa el aspa, tal como se muestra en el diagrama.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> los valores de $a$, $b$ y $c$ que se muestran en la tabla.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <table class="ib-table">
        <tr>
          <th>$x$ (mm)</th>
          <td>$0$</td>
          <td>$16$</td>
          <td>$32$</td>
          <td>$48$</td>
          <td>$64$</td>
        </tr>
        <tr>
          <th>$y$ (mm)</th>
          <td>$1$</td>
          <td>$a$</td>
          <td>$b$</td>
          <td>$c$</td>
          <td>$1$</td>
        </tr>
      </table>

      <p>
        Jan utiliza la regla del trapecio con cuatro intervalos para estimar el área sombreada de la sección transversal del aspa.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la estimación de Jan para el área sombreada de la sección transversal.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) (i) <strong>Escriba</strong> la integral que Jan puede utilizar para hallar el área exacta de la parte sombreada de la sección transversal.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>A partir de lo anterior</strong>, utilice su calculadora de pantalla gráfica para hallar el área de la parte sombreada de la sección transversal. Dé su respuesta redondeada a una cifra decimal.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Calcule</strong> el porcentaje de error de la estimación de Jan en el apartado (b).</div>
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
