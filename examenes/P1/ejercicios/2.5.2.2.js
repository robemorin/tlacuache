import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.2. Amplitud y periodo",
    titulo: "Amplitud, periodo y gráfica de función sinusoidal",
    tipo: 1,
    puntos: 7,
    traza: "2015NOVMSL01-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = 3\\,\\text{sen}(\\pi x)$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; <strong>Escriba</strong> la amplitud de $f$.</div>
      <div class="inciso-puntos">[1]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; <strong>Halle</strong> el período de $f$.</div>
      <div class="inciso-puntos">[2]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="6" color="gray" alto="28"></tlacuache-renglon>
    </div>

    <div class="inciso" style="margin-top:14px;">
      <div class="inciso-texto">(c) &nbsp; En la siguiente cuadrícula, <strong>dibuje aproximadamente</strong> el gráfico de $y = f(x)$, para $0 \\le x \\le 3$.</div>
      <div class="inciso-puntos">[4]</div>
    </div>

    <div class="figura">
      <tlacuache-ejes width="380" height="310" x-min="-1" x-max="4" y-min="-4" y-max="4"
          x-step="1" y-step="1" x-label="x" y-label="y" grid="major">
      </tlacuache-ejes>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) Amplitud $= 3$</span><span style="font-weight:700; white-space:nowrap;">A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Período $= \\frac{2\\pi}{\\pi} = 2$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Curva senoidal que inicia en $(0, 0)$ con período $2$; cortes en $x = 0, 1, 2, 3$; máximos en $(0.5, 3)$ y $(2.5, 3)$, mínimo en $(1.5, -3)$; dominio correcto $0 \\le x \\le 3$</span><span style="font-weight:700; white-space:nowrap;">A1 A1 A1 A1 [Total: 7]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
