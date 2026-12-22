import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Intersecciones con el eje x y vértice de función cuadrática",
    tipo: 1,
    puntos: 6,
    traza: "2013MAYMSL01-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama muestra parte de la gráfica de $f(x) = (x - 1)(x + 3)$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="340" height="200" viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg">
          <!-- Ejes -->
          <line x1="20" y1="60" x2="320" y2="60" stroke="#111" stroke-width="1.3"/>
          <polygon points="320,60 313,56 313,64" fill="#111"/>
          <text x="315" y="50" font-family="Georgia, serif" font-style="italic" font-size="14">x</text>
          <line x1="185" y1="190" x2="185" y2="15" stroke="#111" stroke-width="1.3"/>
          <polygon points="185,15 181,22 189,22" fill="#111"/>
          <text x="193" y="25" font-family="Georgia, serif" font-style="italic" font-size="14">f(x)</text>
          <!-- Parábola f(x) = (x-1)(x+3) con vértice en (-1,-4), raíces en -3 y 1 -->
          <!-- Mapeo: x_svg = 185 + 35*x, y_svg = 60 - 22*y -->
          <!-- x=-3.6 -> x_svg=59, y=1.56 -> y_svg=25.7 -->
          <!-- x=-1 -> x_svg=150, y=-4 -> y_svg=148 -->
          <!-- x=1.6 -> x_svg=241, y=2.76 -> y_svg=-0.7 -->
          <path d="M 59 10 Q 150 286 241 10" fill="none" stroke="#111" stroke-width="1.6"/>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> los puntos de corte con el eje $x$ de la gráfica de $f$.</div>
        <span class="puntaje">[2]</span>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> las coordenadas del vértice de la gráfica de $f$.</div>
        <span class="puntaje">[4]</span>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="10" style="width:100%; display:block;"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $x = 1$, $x = -3$ (aceptar $(1, 0)$, $(-3, 0)$)</span><span style="font-weight:700; white-space:nowrap;">A1 A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Coordenada $x$ del vértice: $x = \\dfrac{1 + (-3)}{2} = -1$ (o mediante $f'(x) = 0$ o completando el cuadrado). Coordenada $y$: $f(-1) = (-2)(2) = -4$. Vértice $(-1, -4)$.</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 (M1) A1 [4]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
