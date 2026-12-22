import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Vértice, eje de simetría, raíces y gráfica de cuadrática",
    tipo: 1,
    puntos: 15,
    traza: "2008MAYMSL01-TZ1-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = 3(x + 1)^2 - 12$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Muestre que</strong> $f(x) = 3x^2 + 6x - 9$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) Para el gráfico de $f$:
          <div class="subapartado">(i) <strong>escriba</strong> las coordenadas del vértice;</div>
          <div class="subapartado">(ii) <strong>escriba</strong> la <strong>ecuación</strong> del eje de simetría;</div>
          <div class="subapartado">(iii) <strong>escriba</strong> la intersección con el eje $y$;</div>
          <div class="subapartado">(iv) <strong>halle</strong> ambas intersecciones con el eje $x$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[8]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>A partir de lo anterior</strong>, <strong>dibuje aproximadamente</strong> el gráfico de $f$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d) Sea $g(x) = x^2$. El gráfico de $f$ se puede obtener a partir del gráfico de $g$ mediante las dos transformaciones siguientes:
          <div style="margin: 10px 0 10px 48px;">
            un estiramiento de factor de escala $t$ en la dirección del eje $y$<br>
            seguido de<br>
            una traslación de $\\begin{pmatrix} p \\\\ q \\end{pmatrix}$.
          </div>
          <strong>Halle</strong> $\\begin{pmatrix} p \\\\ q \\end{pmatrix}$ y el valor de $t$.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $f(x) = 3(x^2 + 2x + 1) - 12 = 3x^2 + 6x + 3 - 12 = 3x^2 + 6x - 9$</span><span style="font-weight:700; white-space:nowrap;">A1 A1 AG N0 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b)(i) Vértice en $(-1, -12)$</span><span style="font-weight:700; white-space:nowrap;">A1 A1 N2</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b)(ii) $x = -1$ (debe ser una ecuación)</span><span style="font-weight:700; white-space:nowrap;">A1 N1</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b)(iii) $(0, -9)$</span><span style="font-weight:700; white-space:nowrap;">A1 N1</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b)(iv) $3(x + 3)(x - 1) = 0 \\Rightarrow (-3, 0), \\; (1, 0)$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 A1 A1 N1N1 [8]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Parábola abierta hacia arriba con vértice $(-1, -12)$, corte en $y = -9$ y cortes en $x = -3$ y $x = 1$ en posiciones aproximadamente correctas.</span><span style="font-weight:700; white-space:nowrap;">A1 A1 N2 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(d) $\\begin{pmatrix} p \\\\ q \\end{pmatrix} = \\begin{pmatrix} -1 \\\\ -12 \\end{pmatrix}$, $t = 3$ (aceptar $p = -1, \\; q = -12, \\; t = 3$)</span><span style="font-weight:700; white-space:nowrap;">A1 A1 A1 N3 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
