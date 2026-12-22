import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Probabilidad condicionada y valor esperado con dos dados",
    tipo: 1,
    puntos: 13,
    traza: "2008NOVMSL01-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">
        <h2>SECCIÓN B</h2>
        <p><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en las hojas de respuestas provistas. Empiece una página nueva para cada respuesta.</p>
      </div>
      <p>Se tiran dos dados normales, de seis caras. A continuación se muestra un diagrama que representa el espacio muestral.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="390" height="215" viewBox="0 0 390 215" xmlns="http://www.w3.org/2000/svg">
          <!-- Títulos -->
          <text x="275" y="18" font-family="Georgia, serif" font-size="13" text-anchor="middle">Puntuación del segundo dado</text>
          <text x="145" y="128" font-family="Georgia, serif" font-size="13" text-anchor="end">Puntuación del primer dado</text>
          <!-- Líneas divisoras -->
          <line x1="185" y1="28" x2="185" y2="205" stroke="black" stroke-width="1.2"/>
          <line x1="155" y1="54" x2="365" y2="54" stroke="black" stroke-width="1.2"/>
          <!-- Encabezados columnas 1..6 -->
          <text x="205" y="44" font-family="Georgia, serif" font-size="13" text-anchor="middle">1</text>
          <text x="233" y="44" font-family="Georgia, serif" font-size="13" text-anchor="middle">2</text>
          <text x="261" y="44" font-family="Georgia, serif" font-size="13" text-anchor="middle">3</text>
          <text x="289" y="44" font-family="Georgia, serif" font-size="13" text-anchor="middle">4</text>
          <text x="317" y="44" font-family="Georgia, serif" font-size="13" text-anchor="middle">5</text>
          <text x="345" y="44" font-family="Georgia, serif" font-size="13" text-anchor="middle">6</text>
          <!-- Encabezados filas 1..6 -->
          <text x="170" y="76" font-family="Georgia, serif" font-size="13" text-anchor="middle">1</text>
          <text x="170" y="100" font-family="Georgia, serif" font-size="13" text-anchor="middle">2</text>
          <text x="170" y="124" font-family="Georgia, serif" font-size="13" text-anchor="middle">3</text>
          <text x="170" y="148" font-family="Georgia, serif" font-size="13" text-anchor="middle">4</text>
          <text x="170" y="172" font-family="Georgia, serif" font-size="13" text-anchor="middle">5</text>
          <text x="170" y="196" font-family="Georgia, serif" font-size="13" text-anchor="middle">6</text>
          <!-- Puntos del espacio muestral (6x6) -->
          <!-- Fila 1 -->
          <circle cx="205" cy="72" r="2.5" fill="black"/><circle cx="233" cy="72" r="2.5" fill="black"/><circle cx="261" cy="72" r="2.5" fill="black"/><circle cx="289" cy="72" r="2.5" fill="black"/><circle cx="317" cy="72" r="2.5" fill="black"/><circle cx="345" cy="72" r="2.5" fill="black"/>
          <!-- Fila 2 -->
          <circle cx="205" cy="96" r="2.5" fill="black"/><circle cx="233" cy="96" r="2.5" fill="black"/><circle cx="261" cy="96" r="2.5" fill="black"/><circle cx="289" cy="96" r="2.5" fill="black"/><circle cx="317" cy="96" r="2.5" fill="black"/><circle cx="345" cy="96" r="2.5" fill="black"/>
          <!-- Fila 3 -->
          <circle cx="205" cy="120" r="2.5" fill="black"/><circle cx="233" cy="120" r="2.5" fill="black"/><circle cx="261" cy="120" r="2.5" fill="black"/><circle cx="289" cy="120" r="2.5" fill="black"/><circle cx="317" cy="120" r="2.5" fill="black"/><circle cx="345" cy="120" r="2.5" fill="black"/>
          <!-- Fila 4 -->
          <circle cx="205" cy="144" r="2.5" fill="black"/><circle cx="233" cy="144" r="2.5" fill="black"/><circle cx="261" cy="144" r="2.5" fill="black"/><circle cx="289" cy="144" r="2.5" fill="black"/><circle cx="317" cy="144" r="2.5" fill="black"/><circle cx="345" cy="144" r="2.5" fill="black"/>
          <!-- Fila 5 -->
          <circle cx="205" cy="168" r="2.5" fill="black"/><circle cx="233" cy="168" r="2.5" fill="black"/><circle cx="261" cy="168" r="2.5" fill="black"/><circle cx="289" cy="168" r="2.5" fill="black"/><circle cx="317" cy="168" r="2.5" fill="black"/><circle cx="345" cy="168" r="2.5" fill="black"/>
          <!-- Fila 6 -->
          <circle cx="205" cy="192" r="2.5" fill="black"/><circle cx="233" cy="192" r="2.5" fill="black"/><circle cx="261" cy="192" r="2.5" fill="black"/><circle cx="289" cy="192" r="2.5" fill="black"/><circle cx="317" cy="192" r="2.5" fill="black"/><circle cx="345" cy="192" r="2.5" fill="black"/>
        </svg>
      </div>
      <p>Sea $X$ la suma de las puntuaciones obtenidas con los dos dados.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Halle</strong>:
          <div class="subapartado">(i) $\\text{P}(X = 6)$;</div>
          <div class="subapartado">(ii) $\\text{P}(X > 6)$;</div>
          <div class="subapartado">(iii) $\\text{P}(X = 7 \\mid X > 5)$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) Elena inventa un juego, que consiste en tirar los dos dados.
          <div class="subapartado">Si la suma es igual a $6$, gana $3$ puntos.</div>
          <div class="subapartado">Si la suma es mayor que $6$, gana $1$ punto.</div>
          <div class="subapartado">Si la suma es menor que $6$, <strong>pierde</strong> $k$ puntos.</div>
          <p style="margin-top:8px;"><strong>Halle</strong> el valor de $k$ para el cual el número esperado de puntos de Elena es cero.</p>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[7]</div>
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
