import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Composición gráfica y transformación vertical de función",
    tipo: 1,
    puntos: 5,
    traza: "2021MAYAASL01-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">Sección A</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> 
        Conteste <strong>todas</strong> las preguntas. Escriba sus respuestas en las casillas provistas a tal efecto. De ser necesario, se puede continuar desarrollando la respuesta en el espacio que queda debajo de las líneas.
      </p>

      <span class="puntuacion-max">[Puntuación máxima: 5]</span>
      </div>

      <p>La gráfica de $y = f(x)$ para $-4 \\le x \\le 6$ se muestra en la siguiente figura.</p>

      <div class="figura-box">
        <!-- Cuadrícula exacta: x de -4 a 6 (paso 2, 18px por unidad -> 180px), y de -6 a 8 (paso 2, 18px por unidad -> 252px) -->
        <!-- Origen (0,0) en (102, 174): x = 102 + 18*x_val, y = 174 - 18*y_val -->
        <svg width="245" height="305" viewBox="0 0 245 305" xmlns="http://www.w3.org/2000/svg">
          <!-- Cuadrícula -->
          <g stroke="#cbd5e1" stroke-width="1">
            <!-- Verticales: x = -4,-2,0,2,4,6 -->
            <line x1="30" y1="30" x2="30" y2="282"/>
            <line x1="66" y1="30" x2="66" y2="282"/>
            <line x1="102" y1="30" x2="102" y2="282"/>
            <line x1="138" y1="30" x2="138" y2="282"/>
            <line x1="174" y1="30" x2="174" y2="282"/>
            <line x1="210" y1="30" x2="210" y2="282"/>
            <!-- Horizontales: y = 8,6,4,2,0,-2,-4,-6 -->
            <line x1="30" y1="30" x2="210" y2="30"/>
            <line x1="30" y1="66" x2="210" y2="66"/>
            <line x1="30" y1="102" x2="210" y2="102"/>
            <line x1="30" y1="138" x2="210" y2="138"/>
            <line x1="30" y1="174" x2="210" y2="174"/>
            <line x1="30" y1="210" x2="210" y2="210"/>
            <line x1="30" y1="246" x2="210" y2="246"/>
            <line x1="30" y1="282" x2="210" y2="282"/>
          </g>
          <!-- Ejes -->
          <line x1="30" y1="174" x2="225" y2="174" stroke="#111" stroke-width="1.3"/>
          <polyline points="219,170 225,174 219,178" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="102" y1="282" x2="102" y2="18" stroke="#111" stroke-width="1.3"/>
          <polyline points="98,24 102,18 106,24" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Gráfica f(x): y=4 en [-4,0] y y=6 - 0.5(x-2)^2 en [0,6] -->
          <line x1="30" y1="102" x2="102" y2="102" stroke="#111" stroke-width="1.8"/>
          <!-- Parábola Bézier cuadrática exacta en [0,6]: P0=(102,102), P2=(210,210). Tangente en x=0 tiene pendiente 2 (dy/dx=-2 en SVG -> en x=3, y_val=4+6=10 -> y_svg=174-180=-6) -->
          <path d="M 102,102 Q 156,-6 210,210" fill="none" stroke="#111" stroke-width="1.8"/>
          <!-- Etiquetas ejes -->
          <text x="98" y="13" font-family="Georgia, serif" font-style="italic" font-size="13">y</text>
          <text x="229" y="178" font-family="Georgia, serif" font-style="italic" font-size="13">x</text>
          <!-- Números eje x -->
          <text x="22" y="188" font-family="Georgia, serif" font-size="12">−4</text>
          <text x="58" y="188" font-family="Georgia, serif" font-size="12">−2</text>
          <text x="90" y="188" font-family="Georgia, serif" font-size="12">0</text>
          <text x="135" y="188" font-family="Georgia, serif" font-size="12">2</text>
          <text x="171" y="188" font-family="Georgia, serif" font-size="12">4</text>
          <text x="207" y="188" font-family="Georgia, serif" font-size="12">6</text>
          <!-- Números eje y -->
          <text x="89" y="34" font-family="Georgia, serif" font-size="12">8</text>
          <text x="89" y="70" font-family="Georgia, serif" font-size="12">6</text>
          <text x="89" y="106" font-family="Georgia, serif" font-size="12">4</text>
          <text x="89" y="142" font-family="Georgia, serif" font-size="12">2</text>
          <text x="82" y="214" font-family="Georgia, serif" font-size="12">−2</text>
          <text x="82" y="250" font-family="Georgia, serif" font-size="12">−4</text>
          <text x="82" y="286" font-family="Georgia, serif" font-size="12">−6</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> <strong>Escriba</strong> el valor de:</div>
        <span class="puntos"></span>
      </div>
      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(i)</span> $f(2)$;</div>
        <span class="puntos"></span>
      </div>
      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(ii)</span> $(f \\circ f)(2)$.</div>
        <span class="puntos">[2]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> Sea $g(x) = \\dfrac{1}{2}f(x) + 1$ para $-4 \\le x \\le 6$. En los ejes anteriores, <strong>dibuje aproximadamente</strong> la gráfica de $g$.</div>
        <span class="puntos">[3]</span>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="5" color="gray" alto="24"></tlacuache-renglon>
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
