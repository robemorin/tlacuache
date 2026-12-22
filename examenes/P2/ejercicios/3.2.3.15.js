import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Regla del coseno y trigonometría en pirámide triangular",
    tipo: 1,
    puntos: 6,
    traza: "2019NOVMSL02-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 6]</div>
      </div>

      <p><strong>${i}.</strong> En la siguiente figura se muestra una pirámide de base triangular; dicha base es $\\text{ADC}$. La arista $\\text{BD}$ es perpendicular a las aristas $\\text{AD}$ y $\\text{CD}$.</p>

      <p class="no-escala">la figura no está dibujada a escala</p>
      <div class="diagrama-box">
        <svg width="310" height="215" viewBox="0 0 310 215" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
          <!-- Vértices: B=(125,22), D=(125,152), A=(55,188), C=(258,188) -->
          <!-- Cara ABD -->
          <polygon points="125,22 55,188 125,152" fill="#b8bcc2" stroke="none"/>
          <!-- Cara CBD -->
          <polygon points="125,22 125,152 258,188" fill="#8b9098" stroke="none"/>
          <!-- Contorno exterior -->
          <polygon points="125,22 55,188 258,188" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Aristas interiores -->
          <line x1="125" y1="22" x2="125" y2="152" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
          <line x1="55" y1="188" x2="125" y2="152" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
          <line x1="125" y1="152" x2="258" y2="188" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
          <!-- Ángulo recto BDA -->
          <polyline points="116,156.6 116,144.6 125,140" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Ángulo recto BDC -->
          <polyline points="135,154.7 135,142.7 125,140" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Arcos de ángulos en B y A -->
          <path d="M 116,44 A 24 24 0 0 0 139,40" fill="none" stroke="#111" stroke-width="1.1"/>
          <path d="M 65,165 A 25 25 0 0 1 77,177" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Etiquetas -->
          <text x="120" y="15">B</text>
          <text x="120" y="170">D</text>
          <text x="41" y="194">A</text>
          <text x="263" y="194">C</text>
          <text x="72" y="106" font-style="italic">x</text>
          <text x="198" y="104"><tspan font-style="italic">x</tspan> + 2</text>
          <text x="148" y="205">28.4</text>
        </svg>
      </div>

      <p style="text-align: center;">$\\text{AC} = 28.4\\text{ cm}, \\quad \\text{AB} = x\\text{ cm}, \\quad \\text{BC} = x + 2\\text{ cm}, \\quad \\text{A}\\hat{\\text{B}}\\text{C} = 0.667, \\quad \\text{B}\\hat{\\text{A}}\\text{D} = 0.611$</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><strong>Calcule</strong> $\\text{AD}$.</div>
        <div class="puntos">[6]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="11" color="gray" alto="26"></tlacuache-renglon>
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
