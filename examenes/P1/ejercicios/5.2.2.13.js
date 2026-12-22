import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.2. Cálculo diferencial",
    seccion: "5.2.2. La derivada como gradiente y tasa de cambio instantánea",
    titulo: "Interpretación gráfica de primera y segunda derivada",
    tipo: 1,
    puntos: 6,
    traza: "2010MAYMSL01-TZ2-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una función $f$ está definida en el intervalo $-4 \\le x \\le 3$. A continuación se muestra la gráfica de $f$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="430" height="250" x-min="-5" x-max="4.5" y-min="-14" y-max="7" x-step="1" y-step="5" x-label="x" y-label="y" grid="major">
          <tlacuache-plot fn="0.25*x^4 + (1/3)*x^3 - 3*x^2 + 3" x-min="-4" x-max="3" color="black" stroke-width="2"></tlacuache-plot>
        </tlacuache-ejes>
      </div>
      <p>La gráfica presenta un máximo local para $x = 0$, y mínimos locales para $x = -3$, $x = 2$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> las intersecciones con el eje $x$ de la gráfica de la función derivada, $f'$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> todos los valores de $x$ para los cuales $f'(x)$ es positiva.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) En el punto $\\text{D}$, perteneciente a la gráfica de $f$, la coordenada $x$ es $-0.5$. <strong>Explique</strong> por qué en el punto $\\text{D}$ se cumple $f''(x) < 0$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="9" color="gray" alto="26"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) Intersecciones con el eje $x$ en $-3,\\; 0,\\; 2$</span><span style="font-weight:700; white-space:nowrap;">A2 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $-3 < x < 0$, $\\; 2 < x < 3$</span><span style="font-weight:700; white-space:nowrap;">A1A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) La gráfica de $f$ es cóncava hacia abajo (o la primera derivada es decreciente) en $x = -0.5$, por lo tanto $f''(x) < 0$.</span><span style="font-weight:700; white-space:nowrap;">R2 AG [2]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
