import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.3. Intersecciones y raíces",
    titulo: "Función cuadrática a partir de cortes y eje de simetría",
    tipo: 1,
    puntos: 6,
    traza: "2010MAYMSL01-TZ2-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">SECCIÓN A</div>
      <p class="seccion-nota"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en los espacios provistos.</p>
      <p>Sea $f(x) = p(x - q)(x - r)$. A continuación se muestra una parte de la gráfica de $f$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="400" height="250" x-min="-4.5" x-max="6.5" y-min="-6.5" y-max="4.5" x-step="2" y-step="2" x-label="x" y-label="y" grid="major">
          <tlacuache-plot fn="0.5*(x+2)*(x-4)" color="black" stroke-width="2"></tlacuache-plot>
          <tlacuache-plot points="-2,0; 0,-4; 4,0" point-style="dot" color="black" size="2"></tlacuache-plot>
        </tlacuache-ejes>
      </div>
      <p>La gráfica pasa por los puntos $(-2,\\,0)$, $(0,\\,-4)$ y $(4,\\,0)$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> el valor de $q$ y el de $r$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> la ecuación del eje de simetría.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor de $p$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="8" color="gray" alto="26"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $q = -2,\\; r = 4$ (o $q = 4,\\; r = -2$)</span><span style="font-weight:700; white-space:nowrap;">A1A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $x = 1$ (debe ser una ecuación)</span><span style="font-weight:700; white-space:nowrap;">A1 [1]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Sustituyendo $(0,\\,-4)$: $-4 = p(0 - (-2))(0 - 4) \\Rightarrow -4 = -8p \\Rightarrow p = \\dfrac{4}{8} = \\dfrac{1}{2}$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1) A1 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
