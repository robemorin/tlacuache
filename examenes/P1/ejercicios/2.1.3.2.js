import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Análisis gráfico de función racional con GDC",
    tipo: 1,
    puntos: 7,
    traza: "2023MAYAISL01-TZ2-11"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere $f(x) = 3x^2 - \\dfrac{5}{x}$, $x \\ne 0$. La gráfica de $f$ para $0 < x \\le 5$ se muestra en los siguientes ejes.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="440" height="290" x-min="-5" x-max="5" y-min="-60" y-max="80" x-step="1" y-step="20" x-label="x" y-label="y" grid="major">
          <tlacuache-plot fn="3*x^2 - 5/x" x-min="0.08" x-max="5" color="black" stroke-width="2"></tlacuache-plot>
        </tlacuache-ejes>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a)
          <div class="subapartado">(i) <strong>Dibuje aproximadamente</strong> la gráfica de $f$, para $-5 \\le x < 0$, en los mismos ejes.</div>
          <div class="subapartado">(ii) <strong>Escriba</strong> la coordenada $x$ del punto mínimo local.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Use</strong> su calculadora de pantalla gráfica para <strong>hallar</strong> las soluciones de la ecuación $f(x) = 20$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> la ecuación de la asíntota vertical de la gráfica de $f$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="7" color="gray" alto="28"></tlacuache-renglon>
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
