import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.3. Área bajo la curva",
    titulo: "Tangente a parábola y área bajo la curva",
    tipo: 1,
    puntos: 16,
    traza: "2011MAYMSL01-TZ2-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente figura muestra parte de la gráfica de la función $f(x) = 2x^2$.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="320" height="230" viewBox="0 0 320 230">
          <!-- Región sombreada R entre parábola y tangente en [0, 1] y eje x -->
          <!-- Escala: origen en (95, 190); 1 unidad x = 110px; 1 unidad y = 45px -->
          <!-- Parábola y=2x^2: x=0->(95,190), x=0.5->(150,167.5), x=1->(205,100), x=1.2->(227,60.4) -->
          <!-- Tangente y=4x-2: x=0.5->(150,190), x=1->(205,100) -->
          <path d="M 95,190 Q 150,190 205,100 L 150,190 Z" fill="#cbd5e1" stroke="none"/>
          <!-- Ejes -->
          <line x1="25" y1="190" x2="290" y2="190" stroke="#111" stroke-width="1.4"/>
          <polyline points="283,186 290,190 283,194" fill="none" stroke="#111" stroke-width="1.4"/>
          <line x1="95" y1="220" x2="95" y2="18" stroke="#111" stroke-width="1.4"/>
          <polyline points="91,25 95,18 99,25" fill="none" stroke="#111" stroke-width="1.4"/>
          <!-- Parábola f(x)=2x^2 -->
          <path d="M 40,167.5 Q 95,212.5 205,100" fill="none" stroke="#111" stroke-width="1.8"/>
          <path d="M 205,100 Q 222,70 238,32" fill="none" stroke="#111" stroke-width="1.8"/>
          <!-- Recta tangente T: y=4x-2 -->
          <line x1="138" y1="210" x2="245" y2="35" stroke="#111" stroke-width="1.4"/>
          <!-- Línea punteada x=1 -->
          <line x1="205" y1="100" x2="205" y2="190" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/>
          <!-- Etiquetas -->
          <text x="295" y="194" font-family="Georgia, serif" font-style="italic" font-size="14">x</text>
          <text x="84" y="20" font-family="Georgia, serif" font-style="italic" font-size="14">y</text>
          <text x="84" y="205" font-family="Georgia, serif" font-size="13">0</text>
          <text x="202" y="206" font-family="Georgia, serif" font-size="13">1</text>
          <text x="155" y="150" font-family="Georgia, serif" font-style="italic" font-size="14">f</text>
          <text x="172" y="176" font-family="Georgia, serif" font-style="italic" font-size="14">T</text>
          <text x="142" y="184" font-family="Georgia, serif" font-style="italic" font-size="13">R</text>
        </svg>
      </div>

      <p>La recta $T$ es tangente a la gráfica de $f$ en $x = 1$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Muestre que</strong> la ecuación de $T$ es $y = 4x - 2$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el punto de corte de $T$ con el eje $x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) La región sombreada $R$ está delimitada por la gráfica de $f$, la recta $T$ y el eje $x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) <strong>Escriba</strong> una expresión para el área de $R$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Halle</strong> el área de $R$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[9]</div>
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
