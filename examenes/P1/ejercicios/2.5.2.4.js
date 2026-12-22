import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.2. Amplitud y periodo",
    titulo: "Periodo, gráfica y número de soluciones de función seno",
    tipo: 1,
    puntos: 6,
    traza: "2008MAYMSL01-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere $g(x) = 3\\sin 2x$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> el periodo de $g$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="3" color="gray" alto="26"></tlacuache-renglon>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) En el diagrama siguiente, <strong>dibuje aproximadamente</strong> la curva de $g$, para $0 \\le x \\le 2\\pi$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="460" height="230" viewBox="0 0 460 230" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="13">
          <!-- Cuadrícula vertical: x = 0 en 60, cada pi/4 = 45px, hasta 2pi en 420 -->
          <g stroke="#94a3b8" stroke-width="0.8">
            <line x1="105" y1="20" x2="105" y2="210"/>
            <line x1="150" y1="20" x2="150" y2="210"/>
            <line x1="195" y1="20" x2="195" y2="210"/>
            <line x1="240" y1="20" x2="240" y2="210"/>
            <line x1="285" y1="20" x2="285" y2="210"/>
            <line x1="330" y1="20" x2="330" y2="210"/>
            <line x1="375" y1="20" x2="375" y2="210"/>
            <line x1="420" y1="20" x2="420" y2="210"/>
          </g>
          <!-- Cuadrícula horizontal: y = 0 en 115, cada unidad = 21px -->
          <g stroke="#94a3b8" stroke-width="0.8">
            <line x1="60" y1="31" x2="435" y2="31"/>
            <line x1="60" y1="52" x2="435" y2="52"/>
            <line x1="60" y1="73" x2="435" y2="73"/>
            <line x1="60" y1="94" x2="435" y2="94"/>
            <line x1="60" y1="136" x2="435" y2="136"/>
            <line x1="60" y1="157" x2="435" y2="157"/>
            <line x1="60" y1="178" x2="435" y2="178"/>
            <line x1="60" y1="199" x2="435" y2="199"/>
          </g>
          <!-- Ejes -->
          <g stroke="#111" stroke-width="1.5">
            <!-- Eje y -->
            <line x1="60" y1="215" x2="60" y2="16"/>
            <polyline points="56,22 60,14 64,22" fill="none"/>
            <!-- Eje x -->
            <line x1="56" y1="115" x2="442" y2="115"/>
            <polyline points="436,111 444,115 436,119" fill="none"/>
          </g>
          <!-- Marcas eje y -->
          <g fill="#111" text-anchor="end">
            <text x="53" y="35">4</text>
            <text x="53" y="56">3</text>
            <text x="53" y="77">2</text>
            <text x="53" y="98">1</text>
            <text x="53" y="119">0</text>
            <text x="53" y="140">-1</text>
            <text x="53" y="161">-2</text>
            <text x="53" y="182">-3</text>
            <text x="53" y="203">-4</text>
          </g>
          <!-- Etiquetas ejes -->
          <text x="48" y="18" font-style="italic" fill="#111">y</text>
          <text x="444" y="128" font-style="italic" fill="#111">x</text>
          <!-- Etiquetas eje x -->
          <g fill="#111" text-anchor="middle">
            <!-- pi/2 -->
            <text x="150" y="130">π</text>
            <line x1="143" y1="134" x2="157" y2="134" stroke="#111" stroke-width="1"/>
            <text x="150" y="147">2</text>
            <!-- pi -->
            <text x="240" y="132">π</text>
            <!-- 3pi/2 -->
            <text x="330" y="130">3π</text>
            <line x1="320" y1="134" x2="340" y2="134" stroke="#111" stroke-width="1"/>
            <text x="330" y="147">2</text>
            <!-- 2pi -->
            <text x="420" y="132">2π</text>
          </g>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> el número de soluciones de la ecuación $g(x) = 2$, para $0 \\le x \\le 2\\pi$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="6" color="gray" alto="26"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $\\text{Periodo} = \\pi$</span><span style="font-weight:700; white-space:nowrap;">A1 N1 [1]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Curva seno en $0 \\le x \\le 2\\pi$ con amplitud $3$ (máximos en $(\\frac{\\pi}{4}, 3)$ y $(\\frac{5\\pi}{4}, 3)$; mínimos en $(\\frac{3\\pi}{4}, -3)$ y $(\\frac{7\\pi}{4}, -3)$), periodo $\\pi$ (dos ciclos completos), pasando por $(0,0)$ y $(2\\pi, 0)$.</span><span style="font-weight:700; white-space:nowrap;">A1 A1 A1 N3 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Evidencia de método apropiado (ej. recta $y = 2$ en el gráfico); $4$ soluciones.</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 N2 [2]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
