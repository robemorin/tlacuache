import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.2. Distribución Binomial",
    titulo: "Distribución normal y binomial en lanzamiento de dardos",
    tipo: 1,
    puntos: 14,
    traza: "2021NOVAISL02-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Arianne juega una partida de dardos.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="260" height="140" viewBox="0 0 260 140" xmlns="http://www.w3.org/2000/svg">
          <!-- Diana (círculos concéntricos) -->
          <circle cx="95" cy="70" r="56" fill="#64748b" stroke="#111" stroke-width="1.3"/>
          <circle cx="95" cy="70" r="44" fill="#cbd5e1" stroke="#111" stroke-width="1.2"/>
          <circle cx="95" cy="70" r="28" fill="#64748b" stroke="#111" stroke-width="1.2"/>
          <circle cx="95" cy="70" r="16" fill="#cbd5e1" stroke="#111" stroke-width="1.2"/>
          <circle cx="95" cy="70" r="2.8" fill="#111"/>
          <text x="100" y="65" font-family="Georgia, serif" font-size="13" fill="#111">O</text>
          <!-- Dardo 1 -->
          <g transform="translate(160,82) rotate(18)">
            <line x1="0" y1="0" x2="22" y2="0" stroke="#111" stroke-width="1.2"/>
            <polygon points="22,-2.5 52,-1.5 52,1.5 22,2.5" fill="#94a3b8" stroke="#111" stroke-width="1"/>
            <polygon points="48,-1.5 68,-9 62,0 68,9 48,1.5" fill="#64748b" stroke="#111" stroke-width="1"/>
          </g>
          <!-- Dardo 2 -->
          <g transform="translate(162,96) rotate(42)">
            <line x1="0" y1="0" x2="20" y2="0" stroke="#111" stroke-width="1.2"/>
            <polygon points="20,-2.5 48,-1.5 48,1.5 20,2.5" fill="#94a3b8" stroke="#111" stroke-width="1"/>
            <polygon points="44,-1.5 64,-9 58,0 64,9 44,1.5" fill="#64748b" stroke="#111" stroke-width="1"/>
          </g>
        </svg>
      </div>

      <p>La distancia entre el lugar donde se clavan los dardos de Arianne y el centro ($\\text{O}$) de la diana sigue una distribución normal de media $10\\text{ cm}$ y desviación típica igual a $3\\text{ cm}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Halle</strong> la probabilidad de que Arianne:
          <div class="subapartado">(i) clave un dardo a menos de $13\\text{ cm}$ de $\\text{O}$.</div>
          <div class="subapartado">(ii) clave un dardo a más de $15\\text{ cm}$ de $\\text{O}$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Cada uno de los lanzamientos de Arianne es independiente de sus lanzamientos anteriores.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la probabilidad de que Arianne clave dos dardos consecutivos a más de $15\\text{ cm}$ de $\\text{O}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>En una partida, cada jugador lanza tres dardos en cada turno. El jugador consigue un punto si clava <strong>todos</strong> los dardos (los tres) dentro de la zona central que hay alrededor de $\\text{O}$. Cuando Arianne lanza un dardo, la probabilidad de que lo clave dentro de esta zona es igual a $0.8143$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la probabilidad de que Arianne <strong>no</strong> consiga un punto en uno de esos turnos donde lanza tres dardos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>En la partida Arianne tiene diez turnos, cada uno con tres dardos.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d)
          <div class="subapartado">(i) <strong>Halle</strong> la probabilidad de que Arianne obtenga al menos $5$ puntos en esta partida.</div>
          <div class="subapartado">(ii) <strong>Halle</strong> la probabilidad de que Arianne obtenga al menos $5$ puntos y menos de $8$ puntos.</div>
          <div class="subapartado">(iii) Sabiendo que Arianne obtiene al menos $5$ puntos, <strong>halle</strong> la probabilidad de que Arianne obtenga menos de $8$ puntos.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[7]</div>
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
