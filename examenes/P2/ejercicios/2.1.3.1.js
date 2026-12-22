import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Análisis gráfico de funciones, tangente y exponencial",
    tipo: 1,
    puntos: 16,
    traza: "2023MAYAISL02-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere la función $f(x) = 3x - 1 + 4x^{-2}$. Parte del gráfico de $y = f(x)$ se muestra a continuación.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="400" height="330" x-min="-4" x-max="6" y-min="-8" y-max="14"
            x-step="2" y-step="4" x-label="x" y-label="y" grid="major">
          <tlacuache-plot fn="3*x - 1 + 4/(x^2)" x-min="-4" x-max="-0.5" color="black" stroke-width="2"></tlacuache-plot>
          <tlacuache-plot fn="3*x - 1 + 4/(x^2)" x-min="0.52" x-max="5.0" color="black" stroke-width="2"></tlacuache-plot>
        </tlacuache-ejes>
      </div>

      <p>La función está definida para todos los valores de $x$ excepto para $x = a$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> el valor de $a$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Utilice su calculadora de pantalla gráfica para <strong>hallar</strong> las coordenadas del mínimo local.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>La ecuación $f(x) = w$, donde $w \\in \\mathbb{R}$, tiene tres soluciones.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Identifique</strong> un valor posible para $w$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>La recta $y = mx - \\dfrac{1}{4}$ es tangente a $f(x)$ cuando $x = -4$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Escriba</strong> si el valor de $m$ es positivo o negativo. <strong>Justifique</strong> su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Una segunda función viene dada por $g(x) = kp^x - 9$, donde $p > 0$. El gráfico de $y = g(x)$ corta al eje $y$ en el punto $A(0, -5)$ y pasa por el punto $B(3, 4.5)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Halle</strong> el valor de</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) $k$;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) $p$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Escriba</strong> la ecuación de la asíntota horizontal de $y = g(x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) <strong>Halle</strong> la solución de $f(x) = g(x)$ cuando $x > 0$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Considere una tercera función, $h$, donde $h(x) = f(x) + g(x)$. El punto $C(-1, q)$ pertenece al gráfico de $g(x)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(h) <strong>Indique</strong> si $C$ también pertenece al gráfico de $h(x)$. <strong>Justifique</strong> su respuesta.</div>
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
