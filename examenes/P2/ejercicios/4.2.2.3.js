import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.2. Histogramas y diagramas de caja y bigotes",
    titulo: "Media, diagrama de caja y rango intercuartil de distancias",
    tipo: 1,
    puntos: 5,
    traza: "2019MAYMSL02-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 5]</span>
      </div>

      <p><strong>${i}.</strong> Se preguntó a diez alumnos la distancia, en km, desde su casa hasta el colegio. Sus respuestas se registran a continuación.</p>
      <div class="datos-lista">$0.3 \\quad 0.4 \\quad 3 \\quad 3 \\quad 3.5 \\quad 5 \\quad 7 \\quad 8 \\quad 8 \\quad 10$</div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span> Para estos datos, <strong>halle</strong> la distancia media desde la casa de un alumno hasta el colegio.</div>
        <span class="puntos">[2]</span>
      </div>

      <p>El siguiente diagrama de caja y bigotes representa estos datos.</p>
      <div class="diagrama-box">
        <svg width="420" height="86" viewBox="0 0 420 86" aria-label="Diagrama de caja y bigotes con valores 0.3, 3, p, 8 y 10">
          <!-- Bigote izquierdo -->
          <line x1="35" y1="32" x2="132" y2="32" stroke="#111" stroke-width="1.6"/>
          <line x1="35" y1="12" x2="35" y2="52" stroke="#111" stroke-width="1.6"/>
          <!-- Caja -->
          <rect x="132" y="12" width="180" height="40" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Mediana p -->
          <line x1="177" y1="12" x2="177" y2="52" stroke="#111" stroke-width="1.6"/>
          <!-- Bigote derecho -->
          <line x1="312" y1="32" x2="384" y2="32" stroke="#111" stroke-width="1.6"/>
          <line x1="384" y1="12" x2="384" y2="52" stroke="#111" stroke-width="1.6"/>
          <!-- Etiquetas -->
          <text x="35" y="72" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#111">0.3</text>
          <text x="132" y="72" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#111">3</text>
          <text x="177" y="72" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="15" fill="#111">p</text>
          <text x="312" y="72" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#111">8</text>
          <text x="384" y="72" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#111">10</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span> <strong>Halle</strong> el valor de $p$.</div>
        <span class="puntos">[1]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(c)</span> <strong>Halle</strong> el rango intercuartil.</div>
        <span class="puntos">[2]</span>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
