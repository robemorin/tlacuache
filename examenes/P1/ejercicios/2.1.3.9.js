import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Lectura gráfica, dominio y trazo de función inversa",
    tipo: 1,
    puntos: 6,
    traza: "2014MAYMSL01-TZ2-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente figura muestra el gráfico de $y = f(x)$, para $-4 \\le x \\le 5$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="300" height="290" viewBox="0 0 300 290">
          <!-- Grid: x from -6 to 6 (step 20px, center 150,145), y from -6 to 6 (step 20px) -->
          <g stroke="#cbd5e1" stroke-width="0.8" stroke-dasharray="2,2">
            <!-- vertical lines -->
            <line x1="30" y1="25" x2="30" y2="265"/><line x1="50" y1="25" x2="50" y2="265"/>
            <line x1="70" y1="25" x2="70" y2="265"/><line x1="90" y1="25" x2="90" y2="265"/>
            <line x1="110" y1="25" x2="110" y2="265"/><line x1="130" y1="25" x2="130" y2="265"/>
            <line x1="170" y1="25" x2="170" y2="265"/><line x1="190" y1="25" x2="190" y2="265"/>
            <line x1="210" y1="25" x2="210" y2="265"/><line x1="230" y1="25" x2="230" y2="265"/>
            <line x1="250" y1="25" x2="250" y2="265"/><line x1="270" y1="25" x2="270" y2="265"/>
            <!-- horizontal lines -->
            <line x1="30" y1="25" x2="270" y2="25"/><line x1="30" y1="45" x2="270" y2="45"/>
            <line x1="30" y1="65" x2="270" y2="65"/><line x1="30" y1="85" x2="270" y2="85"/>
            <line x1="30" y1="105" x2="270" y2="105"/><line x1="30" y1="125" x2="270" y2="125"/>
            <line x1="30" y1="165" x2="270" y2="165"/><line x1="30" y1="185" x2="270" y2="185"/>
            <line x1="30" y1="205" x2="270" y2="205"/><line x1="30" y1="225" x2="270" y2="225"/>
            <line x1="30" y1="245" x2="270" y2="245"/><line x1="30" y1="265" x2="270" y2="265"/>
          </g>
          <!-- Axes -->
          <line x1="25" y1="145" x2="282" y2="145" stroke="#111" stroke-width="1.3"/>
          <polyline points="276,141 282,145 276,149" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="150" y1="270" x2="150" y2="15" stroke="#111" stroke-width="1.3"/>
          <polyline points="146,21 150,15 154,21" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Ticks & labels -->
          <text x="285" y="149" font-family="Georgia, serif" font-style="italic" font-size="12">x</text>
          <text x="142" y="14" font-family="Georgia, serif" font-style="italic" font-size="12">y</text>
          <text x="139" y="158" font-family="Georgia, serif" font-size="10">0</text>
          <text x="187" y="158" font-family="Georgia, serif" font-size="10">2</text>
          <text x="227" y="158" font-family="Georgia, serif" font-size="10">4</text>
          <text x="267" y="158" font-family="Georgia, serif" font-size="10">6</text>
          <text x="103" y="158" font-family="Georgia, serif" font-size="10">−2</text>
          <text x="63" y="158" font-family="Georgia, serif" font-size="10">−4</text>
          <text x="23" y="158" font-family="Georgia, serif" font-size="10">−6</text>
          <text x="138" y="109" font-family="Georgia, serif" font-size="10">2</text>
          <text x="138" y="69" font-family="Georgia, serif" font-size="10">4</text>
          <text x="138" y="29" font-family="Georgia, serif" font-size="10">6</text>
          <text x="132" y="189" font-family="Georgia, serif" font-size="10">−2</text>
          <text x="132" y="229" font-family="Georgia, serif" font-size="10">−4</text>
          <text x="132" y="269" font-family="Georgia, serif" font-size="10">−6</text>
          <!-- Curve y = f(x) from (-4,-3) -> (70,205), (-3,-1) -> (90,165), (-2,0) -> (110,145), (0,1) -> (150,125), (2,2) -> (190,105), (5,3) -> (250,85) -->
          <path d="M 70 205 C 74 185, 82 173, 90 165 C 98 157, 104 150, 110 145 C 122 136, 136 131, 150 125 C 170 116, 195 106, 250 85" fill="none" stroke="#111" stroke-width="1.8"/>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Escriba</strong> el valor de
          <div class="subapartado">(i) &nbsp; $f(-3)$;</div>
          <div class="subapartado">(ii) &nbsp; $f^{-1}(1)$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Halle</strong> el dominio de $f^{-1}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; En la cuadrícula anterior, <strong>dibuje aproximadamente</strong> el gráfico de $f^{-1}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="8" alto="24"></tlacuache-renglon>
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
