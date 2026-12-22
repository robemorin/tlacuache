import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Asociación de gráficas cuadráticas y parámetros a, b, c",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYStudiesSL01-TZ0-15"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere los siguientes gráficos de funciones cuadráticas.</p>

      <div class="grid-graficos">
        <!-- Gráfico 1: a<0, b<0, c=0 -->
        <div class="grafico-card">
          <p>Gráfico 1.</p>
          <svg width="200" height="145" viewBox="0 0 200 145" xmlns="http://www.w3.org/2000/svg">
            <line x1="15" y1="75" x2="185" y2="75" stroke="#111" stroke-width="1.2"/>
            <polyline points="179,71 185,75 179,79" fill="none" stroke="#111" stroke-width="1.2"/>
            <line x1="100" y1="138" x2="100" y2="12" stroke="#111" stroke-width="1.2"/>
            <polyline points="96,18 100,12 104,18" fill="none" stroke="#111" stroke-width="1.2"/>
            <text x="184" y="88" font-family="Georgia, serif" font-style="italic" font-size="12">x</text>
            <text x="88" y="18" font-family="Georgia, serif" font-style="italic" font-size="12">y</text>
            <!-- Parabola through (100,75), vertex at (80,55) -->
            <path d="M 35 135 Q 80 35 125 135" fill="none" stroke="#111" stroke-width="1.5"/>
          </svg>
        </div>

        <!-- Gráfico 2: a>0, b<0, c>0 -->
        <div class="grafico-card">
          <p>Gráfico 2.</p>
          <svg width="200" height="145" viewBox="0 0 200 145" xmlns="http://www.w3.org/2000/svg">
            <line x1="15" y1="75" x2="185" y2="75" stroke="#111" stroke-width="1.2"/>
            <polyline points="179,71 185,75 179,79" fill="none" stroke="#111" stroke-width="1.2"/>
            <line x1="100" y1="138" x2="100" y2="12" stroke="#111" stroke-width="1.2"/>
            <polyline points="96,18 100,12 104,18" fill="none" stroke="#111" stroke-width="1.2"/>
            <text x="184" y="88" font-family="Georgia, serif" font-style="italic" font-size="12">x</text>
            <text x="88" y="18" font-family="Georgia, serif" font-style="italic" font-size="12">y</text>
            <!-- Parabola opens up, vertex in Q1 (120, 52), y-intercept > 0 -->
            <path d="M 65 10 Q 120 94 175 10" fill="none" stroke="#111" stroke-width="1.5"/>
          </svg>
        </div>

        <!-- Gráfico 3: a<0, b>0, c<0 -->
        <div class="grafico-card">
          <p>Gráfico 3.</p>
          <svg width="200" height="145" viewBox="0 0 200 145" xmlns="http://www.w3.org/2000/svg">
            <line x1="15" y1="75" x2="185" y2="75" stroke="#111" stroke-width="1.2"/>
            <polyline points="179,71 185,75 179,79" fill="none" stroke="#111" stroke-width="1.2"/>
            <line x1="100" y1="138" x2="100" y2="12" stroke="#111" stroke-width="1.2"/>
            <polyline points="96,18 100,12 104,18" fill="none" stroke="#111" stroke-width="1.2"/>
            <text x="184" y="88" font-family="Georgia, serif" font-style="italic" font-size="12">x</text>
            <text x="88" y="18" font-family="Georgia, serif" font-style="italic" font-size="12">y</text>
            <!-- Parabola opens down, vertex in Q1 (125, 28), y-intercept < 0 -->
            <path d="M 94 138 Q 125 -82 156 138" fill="none" stroke="#111" stroke-width="1.5"/>
          </svg>
        </div>

        <!-- Gráfico 4: a>0, b>0, c<0 -->
        <div class="grafico-card">
          <p>Gráfico 4.</p>
          <svg width="200" height="145" viewBox="0 0 200 145" xmlns="http://www.w3.org/2000/svg">
            <line x1="15" y1="75" x2="185" y2="75" stroke="#111" stroke-width="1.2"/>
            <polyline points="179,71 185,75 179,79" fill="none" stroke="#111" stroke-width="1.2"/>
            <line x1="100" y1="138" x2="100" y2="12" stroke="#111" stroke-width="1.2"/>
            <polyline points="96,18 100,12 104,18" fill="none" stroke="#111" stroke-width="1.2"/>
            <text x="184" y="88" font-family="Georgia, serif" font-style="italic" font-size="12">x</text>
            <text x="88" y="18" font-family="Georgia, serif" font-style="italic" font-size="12">y</text>
            <!-- Parabola opens up, vertex in Q3 (80, 108), y-intercept < 0 -->
            <path d="M 22 18 Q 80 198 138 18" fill="none" stroke="#111" stroke-width="1.5"/>
          </svg>
        </div>

        <!-- Gráfico 5: a>0, b=0, c=0 -->
        <div class="grafico-card">
          <p>Gráfico 5.</p>
          <svg width="200" height="145" viewBox="0 0 200 145" xmlns="http://www.w3.org/2000/svg">
            <line x1="15" y1="75" x2="185" y2="75" stroke="#111" stroke-width="1.2"/>
            <polyline points="179,71 185,75 179,79" fill="none" stroke="#111" stroke-width="1.2"/>
            <line x1="100" y1="138" x2="100" y2="12" stroke="#111" stroke-width="1.2"/>
            <polyline points="96,18 100,12 104,18" fill="none" stroke="#111" stroke-width="1.2"/>
            <text x="184" y="88" font-family="Georgia, serif" font-style="italic" font-size="12">x</text>
            <text x="88" y="18" font-family="Georgia, serif" font-style="italic" font-size="12">y</text>
            <!-- Parabola opens up, vertex at origin (100,75) -->
            <path d="M 45 18 Q 100 132 155 18" fill="none" stroke="#111" stroke-width="1.5"/>
          </svg>
        </div>

        <!-- Gráfico 6: a<0, b=0, c>0 -->
        <div class="grafico-card">
          <p>Gráfico 6.</p>
          <svg width="200" height="145" viewBox="0 0 200 145" xmlns="http://www.w3.org/2000/svg">
            <line x1="15" y1="75" x2="185" y2="75" stroke="#111" stroke-width="1.2"/>
            <polyline points="179,71 185,75 179,79" fill="none" stroke="#111" stroke-width="1.2"/>
            <line x1="100" y1="138" x2="100" y2="12" stroke="#111" stroke-width="1.2"/>
            <polyline points="96,18 100,12 104,18" fill="none" stroke="#111" stroke-width="1.2"/>
            <text x="184" y="88" font-family="Georgia, serif" font-style="italic" font-size="12">x</text>
            <text x="88" y="18" font-family="Georgia, serif" font-style="italic" font-size="12">y</text>
            <!-- Parabola opens down, vertex on positive y-axis (100,56) -->
            <path d="M 45 135 Q 100 -23 155 135" fill="none" stroke="#111" stroke-width="1.5"/>
          </svg>
        </div>
      </div>

      <div class="respuesta-pagina-aparte">
        <p>La ecuación de cada una de esas funciones cuadráticas se puede escribir de la forma $y = ax^2 + bx + c$, donde $a \\ne 0$.</p>
        <p>En la siguiente tabla, cada conjunto de condiciones referidas a las constantes $a$, $b$ y $c$, corresponde a uno de los gráficos de la página contigua.</p>

        <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
          <div class="apartado-texto" style="flex:1;"><strong>Escriba</strong> el número del gráfico correspondiente, junto a cada conjunto de condiciones.</div>
          <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
        </div>

        <table class="ib-table" style="width:75%;">
          <tr>
            <th style="width:50%;">Condiciones</th>
            <th style="width:50%;">Número del gráfico</th>
          </tr>
          <tr><td>$a > 0,\\; b < 0,\\; c > 0$</td><td style="height:34px;"></td></tr>
          <tr><td>$a < 0,\\; b = 0,\\; c > 0$</td><td style="height:34px;"></td></tr>
          <tr><td>$a < 0,\\; b > 0,\\; c < 0$</td><td style="height:34px;"></td></tr>
          <tr><td>$a > 0,\\; b = 0,\\; c = 0$</td><td style="height:34px;"></td></tr>
          <tr><td>$a > 0,\\; b > 0,\\; c < 0$</td><td style="height:34px;"></td></tr>
          <tr><td>$a < 0,\\; b < 0,\\; c = 0$</td><td style="height:34px;"></td></tr>
        </table>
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
