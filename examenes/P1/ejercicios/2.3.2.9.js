import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Altura máxima y alcance en trayectoria parabólica",
    tipo: 1,
    puntos: 6,
    traza: "2018NOVStudiesSL01-TZ0-13"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Bella lanza una pelota desde lo alto de un muro y la pelota cae al suelo, que es horizontal y plano.</p>
      <p>La trayectoria que sigue la pelota está modelizada por la curva cuadrática $y = 3 + 4x - x^2$, donde $x$ representa la distancia horizontal de la pelota e $y$ representa la altura de la pelota respecto al suelo. Todas las distancias se miden en metros.</p>
      <p>La posición del muro coincide con el eje $y$. La curva corta el eje $y$ en el punto $\\text{A}$ y tiene el vértice en el punto $\\text{B}$.</p>

      <div class="diagrama-centro">
        <svg width="260" height="200" viewBox="0 0 260 200" xmlns="http://www.w3.org/2000/svg">
          <!-- Ejes -->
          <line x1="45" y1="175" x2="235" y2="175" stroke="#111" stroke-width="1.3"/>
          <polyline points="228,170 235,175 228,180" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="241" y="180" font-family="Georgia, serif" font-style="italic" font-size="14">x</text>

          <line x1="45" y1="175" x2="45" y2="18" stroke="#111" stroke-width="1.3"/>
          <polyline points="40,25 45,18 50,25" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="31" y="22" font-family="Georgia, serif" font-style="italic" font-size="14">y</text>

          <!-- Parábola y = 3 + 4x - x^2 -->
          <!-- Mapeo: x en [0, 4.65] -> X = 45 + 34*x ; y en [0, 7] -> Y = 175 - 18*y -->
          <!-- A(0,3) -> (45, 121); B(2,7) -> (113, 49); C(4.65, 0) -> (203, 175) -->
          <path d="M 45,121 Q 113,-23 203,175" fill="none" stroke="#111" stroke-width="1.6"/>
          <circle cx="45" cy="121" r="2.8" fill="#111"/>
          <circle cx="113" cy="49" r="2.8" fill="#111"/>
          <text x="28" y="125" font-family="Georgia, serif" font-size="14">A</text>
          <text x="108" y="40" font-family="Georgia, serif" font-size="14">B</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la altura en metros desde la cual se lanzó la pelota.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> la altura máxima, respecto al suelo, que alcanza la pelota.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la distancia horizontal desde la base del muro hasta el punto en el que la pelota toca el suelo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="respuesta-label">Operaciones y respuesta:</div>
        <tlacuache-renglon n="18" color="gray" alto="28"></tlacuache-renglon>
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
