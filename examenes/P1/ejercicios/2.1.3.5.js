import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Recorrido, intersecciones y desigualdad gráfica",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYStudiesSL01-TZ1-15"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere las funciones $f(x) = x^4 - 2$ y $g(x) = x^3 - 4x^2 + 2x + 6$.</p>
      <p>Las funciones se intersecan en los puntos $\\text{P}$ y $\\text{Q}$. Parte de la gráfica de $y = f(x)$ y parte de la gráfica de $y = g(x)$ se muestran en el diagrama.</p>

      <div class="diagrama-centro">
        <tlacuache-ejes width="460" height="270" x-min="-2" x-max="3" y-min="-4" y-max="12" x-step="1" y-step="2" x-label="x" y-label="y" grid="none">
          <tlacuache-plot fn="x^4 - 2" color="black" stroke-width="2"></tlacuache-plot>
          <tlacuache-plot fn="x^3 - 4*x^2 + 2*x + 6" color="#475569" stroke-width="2"></tlacuache-plot>
          <tlacuache-plot points="-1,-1; 1.518,3.315" point-style="dot" color="black" size="3"></tlacuache-plot>
        </tlacuache-ejes>
        <div style="font-size: 0.85rem; color: #334155; margin-top: 2px;">Curva negra: $f(x) = x^4 - 2$ &nbsp;|&nbsp; Curva gris: $g(x) = x^3 - 4x^2 + 2x + 6$ &nbsp;|&nbsp; Puntos de intersección: $\\text{P}$ (izquierda) y $\\text{Q}$ (derecha).</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el recorrido (rango) de $f$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> la coordenada $x$ de $\\text{P}$ y la coordenada $x$ de $\\text{Q}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> los valores de $x$ para los cuales $f(x) > g(x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
        <tlacuache-renglon n="18" color="gray" alto="28"></tlacuache-renglon>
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
