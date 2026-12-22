import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.6. Logaritmos",
    seccion: "2.6.1. Resolución de ecuaciones exponenciales simples",
    titulo: "Función logarítmica simple e inversa exponencial",
    tipo: 1,
    puntos: 13,
    traza: "2012MAYMSL01-TZ1-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="nota-seccion-b">Sección B — NO escriba las soluciones en esta página.</div>
      <p><strong>${i}.</strong> Sea $f(x) = \\log_p(x + 3)$ para $x > -3$. A continuación se muestra parte de la gráfica de $f$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="420" height="230" viewBox="0 0 420 230" xmlns="http://www.w3.org/2000/svg">
          <!-- Origen en (120, 110); escala x: 25px/unidad, escala y: 25px/unidad -->
          <!-- Asíntota x = -3 -> x = 45 -->
          <line x1="45" y1="20" x2="45" y2="215" stroke="#64748b" stroke-width="1.1" stroke-dasharray="5,4"/>
          <!-- Eje x -->
          <line x1="30" y1="110" x2="395" y2="110" stroke="black" stroke-width="1.2"/>
          <polygon points="395,110 388,106 388,114" fill="black"/>
          <!-- Eje y -->
          <line x1="120" y1="215" x2="120" y2="18" stroke="black" stroke-width="1.2"/>
          <polygon points="120,18 116,25 124,25" fill="black"/>
          <text x="401" y="114" font-family="Georgia, serif" font-style="italic" font-size="13">x</text>
          <text x="112" y="15" font-family="Georgia, serif" font-style="italic" font-size="13">y</text>

          <!-- Etiquetas -3 y -2 -->
          <text x="40" y="125" font-family="Georgia, serif" font-size="12" text-anchor="end">−3</text>
          <text x="72" y="125" font-family="Georgia, serif" font-size="12">−2</text>

          <!-- Curva y = log_3(x + 3):
               x=-2.9 -> (47.5, 162)
               x=-2.5 -> (57.5, 126)
               x=-2 -> (70, 110)
               x=0 -> (120, 85)
               x=3 -> (195, 69)
               x=6 -> (270, 60)
               x=10 -> (370, 51) -->
          <path d="M 46.5 210 C 48 160, 54 128, 70 110 C 86 92, 102 88, 120 85 C 165 75, 220 66, 270 60 C 315 55, 345 53, 375 50"
                fill="none" stroke="black" stroke-width="1.8"/>

          <!-- Punto A(6, 2) -->
          <circle cx="270" cy="60" r="3" fill="black"/>
          <text x="270" y="48" font-family="Georgia, serif" font-size="12" text-anchor="middle">A(6, 2)</text>
        </svg>
      </div>
      <p>La gráfica pasa por $\\text{A}(6, 2)$, corta al eje $x$ en $(-2, 0)$ y tiene una asíntota en $x = -3$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $p$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <p>La gráfica de $f$ se refleja respecto a la recta $y = x$ para obtener la gráfica de $g$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) (i) <strong>Escriba</strong> la intersección con el eje $y$ de la gráfica de $g$.
          <div class="subapartado">(ii) <strong>Dibuje aproximadamente</strong> la gráfica de $g$, indicando claramente cualquier asíntota y la imagen de $\\text{A}$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> $g(x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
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
