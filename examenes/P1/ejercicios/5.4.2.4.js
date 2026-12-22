import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.2. Integral definida",
    titulo: "Integral definida a partir de cuarto de círculo y área",
    tipo: 1,
    puntos: 7,
    traza: "2013MAYMSL01-TZ2-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> A continuación se muestra la gráfica de una función $f$, para $0 \\le x \\le 6$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="260" height="220" viewBox="0 0 260 220" xmlns="http://www.w3.org/2000/svg">
          <!-- Origen en (60, 145). Escala: 25 px/u -->
          <!-- Región sombreada: cuarto de círculo de (0,-2) a (2,0) -> (60,195) a (110,145) -->
          <path d="M 60,145 L 60,195 A 50,50 0 0 0 110,145 Z" fill="#cbd5e1"/>
          <!-- Región sombreada positiva: de x=2 (110,145) a x=6 (210,145) -->
          <path d="M 110,145 C 125,95 140,25 155,25 C 175,25 185,95 210,95 L 210,145 Z" fill="#cbd5e1"/>
          <!-- Ejes -->
          <line x1="25" y1="145" x2="245" y2="145" stroke="#111" stroke-width="1.3"/>
          <polyline points="239,141 246,145 239,149" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="60" y1="210" x2="60" y2="15" stroke="#111" stroke-width="1.3"/>
          <polyline points="56,21 60,14 64,21" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="248" y="149" font-family="Georgia, serif" font-style="italic" font-size="13">x</text>
          <text x="52" y="16" font-family="Georgia, serif" font-style="italic" font-size="13">y</text>
          <!-- Curva f -->
          <path d="M 60,195 A 50,50 0 0 0 110,145 C 125,95 140,25 155,25 C 175,25 185,95 210,95" fill="none" stroke="#111" stroke-width="1.8"/>
          <line x1="210" y1="95" x2="210" y2="145" stroke="#111" stroke-width="1.1"/>
          <!-- Etiquetas -->
          <text x="53" y="198" font-family="Georgia, serif" font-size="11" text-anchor="end">−2</text>
          <text x="110" y="159" font-family="Georgia, serif" font-size="11" text-anchor="middle">2</text>
          <text x="210" y="159" font-family="Georgia, serif" font-size="11" text-anchor="middle">6</text>
          <text x="95" y="186" font-family="Georgia, serif" font-style="italic" font-size="13">f</text>
        </svg>
      </div>
      <p>La primera parte de la gráfica es un cuarto de círculo de radio 2 y con centro en el origen.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Halle</strong> $\\displaystyle \\int_0^2 f(x)\\,\\text{d}x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; La región sombreada está delimitada por la gráfica de $f$, el eje $y$, el eje $x$ y la recta $x = 6$. El área de esta región es igual a $3\\pi$.<br><br><strong>Halle</strong> $\\displaystyle \\int_2^6 f(x)\\,\\text{d}x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="#94a3b8" style="width:100%;"></tlacuache-renglon>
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
