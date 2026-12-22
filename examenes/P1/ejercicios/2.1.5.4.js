import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.5. Composición de funciones",
    titulo: "Función inversa, composición y reflexión gráfica",
    tipo: 1,
    puntos: 7,
    traza: "2015MAYMSL01-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama muestra el gráfico de una función $f$.</p>

    <div class="figura">
      <tlacuache-ejes width="460" height="230" x-min="-7" x-max="7" y-min="-3" y-max="3"
          x-step="1" y-step="1" x-label="x" y-label="y" grid="major" aspect-ratio="equal">
        <tlacuache-plot fn="-(x^2)/18 - (5*x)/18 + 16/9" x-min="-2" x-max="6" color="black" stroke-width="2"></tlacuache-plot>
      </tlacuache-ejes>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong> $f^{-1}(-1)$.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Halle</strong> $(f \\circ f)(-1)$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(c) En el mismo diagrama, <strong>dibuje aproximadamente</strong> el gráfico de $y = f(-x)$.</div>
      <div class="inciso-puntos">[2]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="8" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $f^{-1}(-1) = 5$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $f(-1) = 2 \\implies f(2) = 1$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1) A1 N3 [3]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Reflexión respecto al eje $y$: misma intersección con el eje $y$ (A1) y al menos dos de los puntos $(-5,-1), (-2,1), (1,2)$ (A1)</span><span style="font-weight:700; white-space:nowrap;">A1A1 N2 [2]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
