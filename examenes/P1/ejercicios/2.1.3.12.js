import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Gráfica de función inversa, recorrido y valores",
    tipo: 1,
    puntos: 7,
    traza: "2018MAYMSL01-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere una función $f(x)$, para $-2 \\le x \\le 2$. La siguiente figura muestra el gráfico de $f$.</p>

    <div class="figura-box">
      <svg width="340" height="340" viewBox="0 0 340 340" xmlns="http://www.w3.org/2000/svg">
        <!-- Cuadrícula de -3 a 3 (paso 0.5 => 25px por 0.5, origen en 170,170) -->
        <g stroke="#94a3b8" stroke-width="0.7" stroke-dasharray="2,2">
          <!-- Verticales -->
          <line x1="20" y1="20" x2="20" y2="320"/><line x1="45" y1="20" x2="45" y2="320"/>
          <line x1="70" y1="20" x2="70" y2="320"/><line x1="95" y1="20" x2="95" y2="320"/>
          <line x1="120" y1="20" x2="120" y2="320"/><line x1="145" y1="20" x2="145" y2="320"/>
          <line x1="195" y1="20" x2="195" y2="320"/><line x1="220" y1="20" x2="220" y2="320"/>
          <line x1="245" y1="20" x2="245" y2="320"/><line x1="270" y1="20" x2="270" y2="320"/>
          <line x1="295" y1="20" x2="295" y2="320"/><line x1="320" y1="20" x2="320" y2="320"/>
          <!-- Horizontales -->
          <line x1="20" y1="20" x2="320" y2="20"/><line x1="20" y1="45" x2="320" y2="45"/>
          <line x1="20" y1="70" x2="320" y2="70"/><line x1="20" y1="95" x2="320" y2="95"/>
          <line x1="20" y1="120" x2="320" y2="120"/><line x1="20" y1="145" x2="320" y2="145"/>
          <line x1="20" y1="195" x2="320" y2="195"/><line x1="20" y1="220" x2="320" y2="220"/>
          <line x1="20" y1="245" x2="320" y2="245"/><line x1="20" y1="270" x2="320" y2="270"/>
          <line x1="20" y1="295" x2="320" y2="295"/><line x1="20" y1="320" x2="320" y2="320"/>
        </g>
        <!-- Ejes -->
        <line x1="20" y1="170" x2="332" y2="170" stroke="#111" stroke-width="1.4"/>
        <polyline points="325,165 332,170 325,175" fill="none" stroke="#111" stroke-width="1.4"/>
        <line x1="170" y1="320" x2="170" y2="8" stroke="#111" stroke-width="1.4"/>
        <polyline points="165,15 170,8 175,15" fill="none" stroke="#111" stroke-width="1.4"/>
        <!-- Etiquetas ejes -->
        <text x="156" y="16" font-family="Georgia, serif" font-style="italic" font-size="13">y</text>
        <text x="330" y="185" font-family="Georgia, serif" font-style="italic" font-size="13">x</text>
        <text x="174" y="183" font-family="Georgia, serif" font-size="11">0</text>
        <text x="217" y="185" font-family="Georgia, serif" font-size="11">1</text>
        <text x="267" y="185" font-family="Georgia, serif" font-size="11">2</text>
        <text x="317" y="185" font-family="Georgia, serif" font-size="11">3</text>
        <text x="113" y="185" font-family="Georgia, serif" font-size="11">-1</text>
        <text x="63" y="185" font-family="Georgia, serif" font-size="11">-2</text>
        <text x="13" y="185" font-family="Georgia, serif" font-size="11">-3</text>
        <text x="156" y="124" font-family="Georgia, serif" font-size="11">1</text>
        <text x="156" y="74" font-family="Georgia, serif" font-size="11">2</text>
        <text x="156" y="24" font-family="Georgia, serif" font-size="11">3</text>
        <text x="151" y="224" font-family="Georgia, serif" font-size="11">-1</text>
        <text x="151" y="274" font-family="Georgia, serif" font-size="11">-2</text>
        <text x="151" y="324" font-family="Georgia, serif" font-size="11">-3</text>
        <!-- Curva f: (-2,-2) -> (70,270); (0,-0.5) -> (170,195); (1,0) -> (220,170); (2,1) -> (270,120) -->
        <path d="M 70,270 C 75,215 120,198 170,195 C 195,193 210,180 220,170 C 240,152 255,136 270,120" fill="none" stroke="#111" stroke-width="2"/>
      </svg>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">
        (a) <strong>Escriba</strong> el valor de
        <div class="subapartado">(i) $f(0)$;</div>
        <div class="subapartado">(ii) $f^{-1}(1)$.</div>
      </div>
      <div class="apartado-pts">[2]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> el recorrido (rango) de $f^{-1}$.</div>
      <div class="apartado-pts">[1]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(c) En la cuadrícula de arriba, <strong>dibuje aproximadamente</strong> el gráfico de $f^{-1}$.</div>
      <div class="apartado-pts">[4]</div>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="6" color="gray" alto="26"></tlacuache-renglon>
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
