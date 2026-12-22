import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.1. Puntos máximos y mínimos locales",
    titulo: "Derivada, punto mínimo local y gráfica de función racional",
    tipo: 1,
    puntos: 14,
    traza: "2018MAYStudiesSL02-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere la función $f(x) = \\dfrac{48}{x} + kx^2 - 58$, donde $x > 0$ y $k$ es una constante.</p>
      <p>El gráfico de la función pasa por el punto de coordenadas $(4, 2)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el valor de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Utilizando su valor de $k$, <strong>halle</strong> $f'(x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>$\\text{P}$ es el punto mínimo del gráfico de $f(x)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Utilice su respuesta</strong> al apartado (b) para <strong>mostrar que</strong> el valor mínimo de $f(x)$ es $-22$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Escriba</strong> los <strong>dos</strong> valores de $x$ que satisfacen $f(x) = 0$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Dibuje aproximadamente</strong> el gráfico de $y = f(x)$ para $0 &lt; x \\le 6$ y $-30 \\le y \\le 60$. Indique claramente el punto mínimo $\\text{P}$ y los puntos de corte con el eje $x$ en su gráfico.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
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
