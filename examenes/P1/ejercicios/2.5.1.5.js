import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.1. Funciones seno y coseno",
    titulo: "Modelo sinusoidal de marea y profundidad de un río",
    tipo: 1,
    puntos: 6,
    traza: "2024MAYAISL01-TZ1-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente gráfica muestra la profundidad del agua, $d$ metros, en un río $t$ horas después de las 12:00.</p>
      <p>A las 15:00, la profundidad del agua alcanza $7\\text{ m}$, su nivel más alto. A las 21:00, la profundidad del agua desciende a $1\\text{ m}$, su nivel más bajo.</p>
      <p>La profundidad puede modelarse mediante la función $d(t) = a\\sin(bt) + 4$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="440" height="270" x-min="0" x-max="9.8" y-min="0" y-max="8.8" x-step="2" y-step="2" x-label="t" y-label="d" grid="major">
          <tlacuache-plot fn="3*sin(pi*x/6) + 4" x-min="0" x-max="9" color="black" stroke-width="2"></tlacuache-plot>
        </tlacuache-ejes>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el valor de $a$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $b$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la primera hora después de las 12:00 en la que la profundidad es igual a $3\\text{ m}$. Exprese su respuesta redondeada al minuto más cercano.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="16" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $a = \\dfrac{7 - 1}{2} = 3$</span><span style="font-weight:700; white-space:nowrap;">A1 [1]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Semiperíodo $= 21 - 15 = 6\\text{ h} \\Rightarrow \\text{período } T = 12\\text{ h} \\Rightarrow b = \\dfrac{2\\pi}{12} = \\dfrac{\\pi}{6} \\approx 0.524$ (o en grados: $b = \\dfrac{360^\\circ}{12} = 30^\\circ$)</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) $3\\sin\\left(\\dfrac{\\pi}{6}t\\right) + 4 = 3 \\Rightarrow \\sin\\left(\\dfrac{\\pi}{6}t\\right) = -\\dfrac{1}{3} \\Rightarrow t = 6.64904\\dots\\text{ horas}$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1)</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$0.64904 \\times 60 \\approx 39\\text{ min} \\Rightarrow$ 18:39</span><span style="font-weight:700; white-space:nowrap;">A1 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
