import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.3. Área bajo la curva",
    titulo: "Gráficas coseno y cuadrática, y área con calculadora",
    tipo: 1,
    puntos: 15,
    traza: "2009NOVMSL02-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sean $f(x) = 5\\cos\\left(\\dfrac{\\pi}{4}x\\right)$ y $g(x) = -0.5x^2 + 5x - 8$, para $0 \\le x \\le 9$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Sobre un mismo diagrama, <strong>dibuje aproximadamente</strong> las gráficas de $f$ y $g$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) Considere la gráfica de $f$. <strong>Escriba</strong>
          <div class="subapartado">
            <div>(i) la intersección con el eje $x$ que se encuentra entre $x = 0$ y $x = 3$;</div>
            <div>(ii) el período;</div>
            <div>(iii) la amplitud.</div>
          </div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) Considere la gráfica de $g$. <strong>Escriba</strong>
          <div class="subapartado">
            <div>(i) las dos intersecciones con el eje $x$;</div>
            <div>(ii) la ecuación del eje de simetría.</div>
          </div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) Sea $R$ la región delimitada por las gráficas de $f$ y $g$. <strong>Halle</strong> el área de $R$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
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
