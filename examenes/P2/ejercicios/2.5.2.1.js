import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.2. Amplitud y periodo",
    titulo: "Parámetros de función coseno desde máximo y mínimo",
    tipo: 1,
    puntos: 8,
    traza: "2014MAYMSL02-TZ2-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = p\\cos(q(x + r)) + 10$, para $0 \\le x \\le 20$. La siguiente figura muestra el gráfico de $f$.</p>

    <div class="figura">
      <tlacuache-ejes width="360" height="240" x-min="0" x-max="22" y-min="0" y-max="22"
          x-step="4" y-step="4" x-label="x" y-label="y" grid="major">
        <tlacuache-plot fn="8*cos((pi/12)*(x - 4)) + 10" x-min="0" x-max="20" color="black" stroke-width="2"></tlacuache-plot>
        <tlacuache-plot points="4,18; 16,2" point-style="dot" color="black" size="3"></tlacuache-plot>
      </tlacuache-ejes>
    </div>

    <p>El gráfico tiene un máximo en $(4, 18)$ y un mínimo en $(16, 2)$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Escriba</strong> el valor de $r$.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b)</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(i) <strong>Halle</strong> $p$.</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) <strong>Halle</strong> $q$.</div>
      <div class="inciso-puntos">[4]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(c) <strong>Resuelva</strong> $f(x) = 7$.</div>
      <div class="inciso-puntos">[2]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="9" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $r = -4$ (otorgar A1 por $r = 4$)</span><span style="font-weight:700; white-space:nowrap;">A2 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) (i) Enfoque válido: $\\dfrac{18 - 2}{2} \\implies p = 8$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 N2</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(ii) Período $= 24 \\implies q = \\dfrac{2\\pi}{24} = \\dfrac{\\pi}{12}$ (exacto) o $0.262$ (no aceptar grados)</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 N2 [4]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Enfoque válido: $8\\cos\\left(\\frac{\\pi}{12}(x - 4)\\right) + 10 = 7$</span><span style="font-weight:700; white-space:nowrap;">(M1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$x = 11.46828\\dots \\implies x = 11.5$</span><span style="font-weight:700; white-space:nowrap;">A1 N2 [2]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
