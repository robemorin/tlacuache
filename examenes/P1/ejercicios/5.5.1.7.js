import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.5. Métodos numéricos",
    seccion: "5.5.1. Regla del trapecio para aproximación de áreas",
    titulo: "Área de una colina: regla del trapecio e integral",
    tipo: 1,
    puntos: 8,
    traza: "2023MAYAISL01-TZ1-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La sección transversal de una maqueta a escala de una colina se modela mediante la siguiente gráfica.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="420" height="230" x-min="0" x-max="44" y-min="0" y-max="12" x-step="10" y-step="2" x-label="x" y-label="y" grid="none">
          <tlacuache-plot fn="0.04*x^2 - 0.001*x^3" x-min="0" x-max="40" color="black" stroke-width="2"></tlacuache-plot>
        </tlacuache-ejes>
      </div>
      <p>Las alturas de la maqueta se miden a intervalos horizontales y se muestran en la tabla.</p>
      <table class="ib-table">
        <tbody>
          <tr>
            <th>Distancia horizontal, $x\\text{ cm}$</th>
            <td>$0$</td><td>$10$</td><td>$20$</td><td>$30$</td><td>$40$</td>
          </tr>
          <tr>
            <th>Distancia vertical, $y\\text{ cm}$</th>
            <td>$0$</td><td>$3$</td><td>$8$</td><td>$9$</td><td>$0$</td>
          </tr>
        </tbody>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Utilice la regla del trapecio con $h = 10$ para <strong>hallar</strong> una aproximación del área de la sección transversal de la maqueta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Se sabe que la ecuación de la curva es $y = 0.04x^2 - 0.001x^3$, $0 \\le x \\le 40$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b)
          <div class="subapartado">(i) <strong>Escriba</strong> una integral para hallar el área exacta de la sección transversal.</div>
          <div class="subapartado">(ii) <strong>Calcule</strong> el valor del área de la sección transversal con dos cifras decimales.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el error porcentual en el área hallada mediante la regla del trapecio.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="18" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $\\dfrac{10}{2}\\big((0 + 0) + 2(3 + 8 + 9)\\big) = 200\\text{ cm}^2$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b)(i) $\\displaystyle \\int_0^{40} (0.04x^2 - 0.001x^3)\\,\\text{d}x$ (o $\\displaystyle \\int_0^{40} y\\,\\text{d}x$)</span><span style="font-weight:700; white-space:nowrap;">A1A1</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b)(ii) $213.33\\text{ cm}^2$ (exactamente a 2 cifras decimales)</span><span style="font-weight:700; white-space:nowrap;">A2 [4]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) $\\left|\\dfrac{213.333\\dots - 200}{213.333\\dots}\\right| \\times 100 = 6.25\\%$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [2]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
