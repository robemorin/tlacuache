import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.2. Cálculo diferencial",
    seccion: "5.2.2. La derivada como gradiente y tasa de cambio instantánea",
    titulo: "Interpretación gráfica de f'(x), f''(x), máximo e inflexión",
    tipo: 1,
    puntos: 6,
    traza: "2008MAYMSL02-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente figura muestra parte del gráfico de la <strong>función derivada</strong>, $y = f'(x)$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="240" height="160" viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
          <!-- Ejes -->
          <line x1="20" y1="90" x2="225" y2="90" stroke="#111" stroke-width="1.4"/>
          <polygon points="225,90 218,86 218,94" fill="#111"/>
          <line x1="40" y1="155" x2="40" y2="12" stroke="#111" stroke-width="1.4"/>
          <polygon points="40,12 36,19 44,19" fill="#111"/>
          <!-- Parábola invertida: vértice (125, 22), raíces x=85 (p) y x=165 (r) -->
          <path d="M 67,155 Q 125,-110 183,155" fill="none" stroke="#111" stroke-width="1.7"/>
          <!-- Marcas p, q, r -->
          <line x1="85" y1="86" x2="85" y2="94" stroke="#111" stroke-width="1.2"/>
          <line x1="125" y1="86" x2="125" y2="94" stroke="#111" stroke-width="1.2"/>
          <line x1="165" y1="86" x2="165" y2="94" stroke="#111" stroke-width="1.2"/>
          <text x="86" y="106" font-family="Georgia, serif" font-style="italic" font-size="13">p</text>
          <text x="121" y="106" font-family="Georgia, serif" font-style="italic" font-size="13">q</text>
          <text x="157" y="106" font-family="Georgia, serif" font-style="italic" font-size="13">r</text>
          <text x="225" y="103" font-family="Georgia, serif" font-style="italic" font-size="13">x</text>
          <text x="27" y="18" font-family="Georgia, serif" font-style="italic" font-size="13">y</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) En la siguiente cuadrícula, <strong>dibuje aproximadamente</strong> un gráfico de $y = f''(x)$, indicando claramente el punto de intersección con el eje $x$.</div>
        <span class="puntaje">[2]</span>
      </div>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="240" height="150" viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg">
          <g stroke="#cbd5e1" stroke-width="1">
            <line x1="85" y1="15" x2="85" y2="140"/>
            <line x1="125" y1="15" x2="125" y2="140"/>
            <line x1="165" y1="15" x2="165" y2="140"/>
            <line x1="205" y1="15" x2="205" y2="140"/>
            <line x1="20" y1="30" x2="220" y2="30"/>
            <line x1="20" y1="55" x2="220" y2="55"/>
            <line x1="20" y1="105" x2="220" y2="105"/>
            <line x1="20" y1="130" x2="220" y2="130"/>
          </g>
          <line x1="20" y1="80" x2="225" y2="80" stroke="#111" stroke-width="1.4"/>
          <polygon points="225,80 218,76 218,84" fill="#111"/>
          <line x1="45" y1="140" x2="45" y2="12" stroke="#111" stroke-width="1.4"/>
          <polygon points="45,12 41,19 49,19" fill="#111"/>
          <line x1="85" y1="76" x2="85" y2="84" stroke="#111" stroke-width="1.2"/>
          <line x1="125" y1="76" x2="125" y2="84" stroke="#111" stroke-width="1.2"/>
          <line x1="165" y1="76" x2="165" y2="84" stroke="#111" stroke-width="1.2"/>
          <text x="86" y="95" font-family="Georgia, serif" font-style="italic" font-size="13">p</text>
          <text x="121" y="95" font-family="Georgia, serif" font-style="italic" font-size="13">q</text>
          <text x="157" y="95" font-family="Georgia, serif" font-style="italic" font-size="13">r</text>
          <text x="225" y="92" font-family="Georgia, serif" font-style="italic" font-size="13">x</text>
          <text x="32" y="18" font-family="Georgia, serif" font-style="italic" font-size="13">y</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Complete</strong> la tabla para el gráfico de $y = f(x)$.</div>
        <span class="puntaje">[2]</span>
      </div>
      <table class="ib-table">
        <thead>
          <tr>
            <th></th>
            <th>Coordenada $x$</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="text-align:left;">(i) &nbsp; Punto máximo en $f$</td>
            <td style="width:140px;"></td>
          </tr>
          <tr>
            <td style="text-align:left;">(ii) &nbsp; Punto de inflexión en $f$</td>
            <td></td>
          </tr>
        </tbody>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Justifique</strong> su respuesta al apartado (b)(ii).</div>
        <span class="puntaje">[2]</span>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="5" color="gray" alto="26"></tlacuache-renglon>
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
