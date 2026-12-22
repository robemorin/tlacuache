import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.1. Sucesiones aritméticas y sumas parciales",
    titulo: "Volumen de prisma trapezoidal y sucesión aritmética (Tanque)",
    tipo: 1,
    puntos: 16,
    traza: "2020NOVStudiesSL02-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        En el aeropuerto Mills se construye un tanque subterráneo de gran tamaño para almacenar combustible. El tanque tiene forma de prisma trapezoidal isósceles, $\\text{ABCDEFGH}$.
      </p>
      <p>
        $\\text{AB} = 70\\text{ m}$, $\\text{AF} = 200\\text{ m}$, $\\text{AD} = 40\\text{ m}$, $\\text{BC} = 40\\text{ m}$ y $\\text{CD} = 110\\text{ m}$. El ángulo $\\text{ADC} = 60^\\circ$ y el ángulo $\\text{BCD} = 60^\\circ$. El tanque aparece representado a continuación.
      </p>

      <div class="diagrama-centro">
        <div class="figura-nota">la figura no está dibujada a escala</div>
        <svg width="410" height="190" viewBox="0 0 410 190" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif;">
          <!-- Cara frontal: D=(50,165), C=(240,165), A=(85,90), B=(205,90) -->
          <!-- Cara trasera desplazada (+140, -60): F=(225,30), G=(345,30), H=(380,105) -->
          <polygon points="50,165 85,90 205,90 240,165" fill="none" stroke="#111" stroke-width="1.4"/>
          <polyline points="85,90 225,30 345,30 380,105 240,165" fill="none" stroke="#111" stroke-width="1.4"/>
          <line x1="205" y1="90" x2="345" y2="30" stroke="#111" stroke-width="1.3"/>
          <!-- Altura h -->
          <line x1="92" y1="90" x2="92" y2="165" stroke="#111" stroke-width="1.1"/>
          <polygon points="92,90 89,97 95,97" fill="#111"/>
          <polygon points="92,165 89,158 95,158" fill="#111"/>
          <!-- Arcos 60° -->
          <path d="M 78,165 A 28,28 0 0,0 62,139" fill="none" stroke="#111" stroke-width="1"/>
          <path d="M 212,165 A 28,28 0 0,1 228,139" fill="none" stroke="#111" stroke-width="1"/>
          <!-- Vértices -->
          <text x="72" y="88" font-size="14">A</text>
          <text x="208" y="102" font-size="14">B</text>
          <text x="242" y="178" font-size="14">C</text>
          <text x="36" y="176" font-size="14">D</text>
          <text x="220" y="24" font-size="14">F</text>
          <text x="348" y="24" font-size="14">G</text>
          <text x="385" y="112" font-size="14">H</text>
          <!-- Medidas -->
          <text x="140" y="84" font-size="13.5">70</text>
          <text x="142" y="54" font-size="13.5">200</text>
          <text x="48" y="128" font-size="13.5">40</text>
          <text x="230" y="128" font-size="13.5">40</text>
          <text x="135" y="181" font-size="13.5">110</text>
          <text x="98" y="133" font-style="italic" font-size="13.5">h</text>
          <text x="58" y="160" font-size="12">60°</text>
          <text x="216" y="160" font-size="12">60°</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la altura del tanque, $h$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Muestre que</strong> el volumen del tanque es igual a $624\\,000\\text{ m}^3$, redondeando a tres cifras significativas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>
        Una vez finalizada la construcción del tanque, se utiliza una bomba de combustible para verter combustible <strong>en el tanque vacío</strong>. La cantidad de combustible que esta bomba vierte en el tanque <strong>cada hora</strong> va disminuyendo según una progresión aritmética cuyos términos son $u_1, u_2, u_3, \\ldots, u_n$.
      </p>
      <p>Una parte de esta progresión se muestra en la siguiente tabla.</p>

      <table class="ib-table">
        <tr>
          <th>Hora ($n$)</th>
          <td>$1.^{\\text{a}}$</td>
          <td>$2.^{\\text{a}}$</td>
          <td>$3.^{\\text{a}}$</td>
          <td>$\\ldots$</td>
        </tr>
        <tr>
          <th>Cantidad de combustible que se vierte en el tanque durante cada hora, en $\\text{m}^3$ ($u_n$)</th>
          <td>$45\\,000$</td>
          <td>$43\\,200$</td>
          <td>$41\\,400$</td>
          <td>$\\ldots$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> el valor de la diferencia, $d$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> la cantidad de combustible que se vierte en el tanque durante la $13.^{\\text{a}}$ hora.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) (i) <strong>Halle</strong> el valor de $n$ para el cual $u_n = 0$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Escriba</strong> el número de horas que la bomba ha estado vertiendo combustible en el tanque.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Al finalizar la $2.^{\\text{a}}$ hora, el volumen total de combustible que hay en el tanque es igual a $88\\,200\\text{ m}^3$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Halle</strong> la cantidad total de combustible que se vierte en el tanque durante las primeras $8$ horas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) <strong>Muestre que</strong>, si se utiliza esta bomba, el tanque no se acabará de llenar nunca.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
