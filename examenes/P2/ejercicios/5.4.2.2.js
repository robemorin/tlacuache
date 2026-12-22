import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.2. Integral definida",
    titulo: "Función a trozos e integrales de potencias",
    tipo: 1,
    puntos: 14,
    traza: "2016NOVMSL02-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> Una partícula $\\text{P}$ sale del punto $\\text{A}$ y se mueve a lo largo de una línea recta horizontal. Su velocidad $v\\text{ cm s}^{-1}$ al cabo de $t$ segundos viene dada por</p>
      <p>$$v(t) = \\begin{cases} -2t + 2, & \\text{para } 0 \\le t \\le 1 \\\\[6pt] 3\\sqrt{t} + \\dfrac{4}{t^2} - 7, & \\text{para } 1 \\le t \\le 12 \\end{cases}$$</p>
      <p>La siguiente figura muestra el gráfico de $v$.</p>
      <div class="figura-box">
        <svg width="380" height="200" viewBox="0 0 380 200" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 12px;">
          <!-- Ejes: origen en (60, 125). Escala x: 22px por unidad; Escala y: 25px por unidad -->
          <line x1="25" y1="125" x2="355" y2="125" stroke="#111" stroke-width="1.3"/>
          <polyline points="348,120 355,125 348,130" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="60" y1="185" x2="60" y2="15" stroke="#111" stroke-width="1.3"/>
          <polyline points="55,22 60,15 65,22" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Tramo 1: (0,2) -> (60, 75) a (1,0) -> (82, 125) -->
          <line x1="60" y1="75" x2="82" y2="125" stroke="#111" stroke-width="1.6"/>
          <!-- Tramo 2: (1,0) -> min en (1.95, -1.76) -> raíz en (5.22, 0) -> (12, 3.42) -->
          <!-- (1.95, -1.76) => (103, 169); (5.22, 0) => (175, 125); (12, 3.42) => (324, 39.5) -->
          <path d="M 82 125 C 88 158, 95 169, 103 169 C 122 169, 152 140, 175 125 C 225 93, 275 64, 324 40" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Línea punteada en t = 12 -->
          <line x1="324" y1="40" x2="324" y2="125" stroke="#111" stroke-width="1.1" stroke-dasharray="5,5"/>
          <!-- Etiquetas -->
          <text x="48" y="20" font-style="italic">v</text>
          <text x="357" y="137" font-style="italic">t</text>
          <text x="77" y="140">1</text>
          <text x="317" y="140">12</text>
        </svg>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Halle</strong> la velocidad inicial de $\\text{P}$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <p>$\\text{P}$ se encuentra en reposo cuando $t = 1$ y cuando $t = p$.</p>
      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> el valor de $p$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <p>Cuando $t = q$, la aceleración de $\\text{P}$ es igual a cero.</p>
      <div class="inciso">
        <div class="inciso-texto">
          (c)
          <div class="subincisos">
            <div>(i) <strong>Halle</strong> el valor de $q$.</div>
            <div>(ii) <strong>A partir de lo anterior, halle</strong> la <strong>celeridad</strong> de $\\text{P}$ cuando $t = q$.</div>
          </div>
        </div>
        <div class="inciso-puntos">[4]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">
          (d)
          <div class="subincisos">
            <div>(i) <strong>Halle</strong> la distancia total que ha recorrido $\\text{P}$ entre $t = 1$ y $t = p$.</div>
            <div>(ii) <strong>A partir de lo anterior o de cualquier otro modo, halle</strong> el desplazamiento de $\\text{P}$ respecto de $\\text{A}$ cuando $t = p$.</div>
          </div>
        </div>
        <div class="inciso-puntos">[6]</div>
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
