import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Diagrama de dispersión, Pearson y recta de regresión",
    tipo: 1,
    puntos: 16,
    traza: "2019MAYStudiesSL02-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        La temperatura corporal humana saludable es de $37.0\\,^{\\circ}\\text{C}$. Se realizó un examen médico a ocho personas y se registró la diferencia de su temperatura corporal ($^{\\circ}\\text{C}$) respecto a $37.0\\,^{\\circ}\\text{C}$. También se registró su ritmo cardíaco (latidos por minuto).
      </p>
      <table class="ib-table">
        <tr>
          <th>Diferencia de temperatura respecto a $37\\,^{\\circ}\\text{C}$ ($x$)</th>
          <td>$-0.2$</td>
          <td>$0.3$</td>
          <td>$-0.3$</td>
          <td>$-0.2$</td>
          <td>$-0.1$</td>
          <td>$0$</td>
          <td>$0.2$</td>
          <td>$0.5$</td>
        </tr>
        <tr>
          <th>Ritmo cardíaco ($y$)</th>
          <td>$63$</td>
          <td>$77$</td>
          <td>$70$</td>
          <td>$74$</td>
          <td>$65$</td>
          <td>$78$</td>
          <td>$79$</td>
          <td>$86$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Dibuje con precisión</strong> un diagrama de dispersión para la diferencia de temperatura respecto a $37\\,^{\\circ}\\text{C}$ ($x$) en función del ritmo cardíaco ($y$). Utilice una escala de $2\\text{ cm}$ para $0.1\\,^{\\circ}\\text{C}$ en el eje horizontal, comenzando en $-0.3\\,^{\\circ}\\text{C}$. Utilice una escala de $1\\text{ cm}$ para $2$ latidos por minuto en el eje vertical, comenzando en $60$ latidos por minuto.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) <strong>Escriba</strong>, para este conjunto de datos:
          <div class="subapartado">(i) la media de la diferencia de temperatura respecto a $37\\,^{\\circ}\\text{C}$, $\\bar{x}$;</div>
          <div class="subapartado">(ii) la media del número de latidos por minuto, $\\bar{y}$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) <strong>Represente</strong> y rotule el punto $\\text{M}(\\bar{x}, \\bar{y})$ en el diagrama de dispersión.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d)
          <div class="subapartado">(i) Utilice su calculadora de pantalla gráfica para <strong>hallar</strong> el coeficiente de correlación momento-producto de Pearson, $r$.</div>
          <div class="subapartado">(ii) <strong>A partir de lo anterior</strong>, <strong>describa</strong> la correlación entre la diferencia de temperatura respecto a $37\\,^{\\circ}\\text{C}$ y el ritmo cardíaco.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (e) Utilice su calculadora de pantalla gráfica para <strong>hallar</strong> la ecuación de la recta de regresión de $y$ sobre $x$.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (f) <strong>Dibuje con precisión</strong> la recta de regresión de $y$ sobre $x$ en el diagrama de dispersión.
        </div>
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
