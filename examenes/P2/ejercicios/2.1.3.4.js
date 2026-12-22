import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Análisis gráfico con GDC, mínimo local, tangente e intersección",
    tipo: 1,
    puntos: 13,
    traza: "2018NOVStudiesSL02-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere la función $f(x) = \\dfrac{27}{x^2} - 16x$, $x \\ne 0$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Dibuje aproximadamente</strong> el gráfico de $y = f(x)$, para $-4 \\le x \\le 3$ e $-50 \\le y \\le 100$.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) <strong>Utilice</strong> la calculadora de pantalla gráfica para <strong>hallar</strong>
          <div class="subapartado">(i) el cero de $f(x)$;</div>
          <div class="subapartado">(ii) las coordenadas del punto mínimo local;</div>
          <div class="subapartado">(iii) la ecuación de la tangente al gráfico de $y = f(x)$ en el punto $(-2, 38.75)$. Dé la respuesta en la forma $y = mx + c$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) Sobre los mismos ejes de coordenadas <strong>dibuje aproximadamente</strong> el gráfico de la función $g(x) = 10x + 40$.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d) <strong>Resuelva</strong> la ecuación $f(x) = g(x)$.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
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
