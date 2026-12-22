import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Optimización de tiempo y costo en cruce de río",
    tipo: 1,
    puntos: 14,
    traza: "2021NOVAASL02-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner" style="margin-top:0;">Sección B</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> 
        Conteste <strong>todas</strong> las preguntas en el cuadernillo de respuestas provisto. Empiece una página nueva para cada respuesta.
      </p>

      <span class="puntuacion-max">[Puntuación máxima: 14]</span>
      </div>

      <p>
        Los puntos $\\text{A}$ y $\\text{P}$ están situados en las orillas opuestas de un río, de modo tal que $\\text{AP}$ es la menor distancia que hay que recorrer para atravesar el río. El punto $\\text{B}$ representa el centro de una ciudad que está situada a la orilla del río. $\\text{PB} = 215\\,\\text{km}$, $\\text{AP} = 65\\,\\text{km}$ y $\\mathrm{A\\hat{P}B} = 90^\\circ$.
      </p>
      <p>La siguiente figura muestra toda esta información.</p>

      <div class="figura-box">
        <svg width="420" height="165" viewBox="0 0 420 165" xmlns="http://www.w3.org/2000/svg" aria-label="Esquema del río entre A y P y carretera de P a B">
          <defs>
            <pattern id="orilla" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.2"/>
            </pattern>
          </defs>
          <!-- Orilla superior -->
          <rect x="20" y="10" width="380" height="24" fill="url(#orilla)"/>
          <line x1="20" y1="34" x2="400" y2="34" stroke="#111" stroke-width="1.5"/>
          <!-- Orilla inferior -->
          <rect x="20" y="128" width="380" height="24" fill="url(#orilla)"/>
          <line x1="20" y1="128" x2="400" y2="128" stroke="#111" stroke-width="1.5"/>
          <!-- Puntos A, P, B -->
          <circle cx="300" cy="34" r="3.5" fill="#111"/>
          <text x="295" y="25" font-family="Georgia, serif" font-size="13" font-weight="bold">A</text>
          <circle cx="300" cy="128" r="3.5" fill="#111"/>
          <text x="296" y="146" font-family="Georgia, serif" font-size="13" font-weight="bold">P</text>
          <circle cx="65" cy="128" r="3.5" fill="#111"/>
          <text x="61" y="146" font-family="Georgia, serif" font-size="13" font-weight="bold">B</text>
          <!-- Línea punteada AP y ángulo recto -->
          <line x1="300" y1="34" x2="300" y2="128" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
          <polyline points="290,128 290,118 300,118" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Cotas -->
          <line x1="316" y1="36" x2="316" y2="126" stroke="#111" stroke-width="1"/>
          <text x="323" y="84" font-family="Georgia, serif" font-size="13">65 km</text>
          <line x1="67" y1="118" x2="298" y2="118" stroke="#111" stroke-width="1"/>
          <text x="160" y="112" font-family="Georgia, serif" font-size="13">215 km</text>
          <text x="180" y="80" font-family="Georgia, serif" font-size="14">río</text>
        </svg>
      </div>

      <p>
        Un barco se desplaza a una velocidad promedio de $42\\,\\text{km h}^{-1}$. Un autobús se desplaza por la carretera recta que va de $\\text{P}$ a $\\text{B}$ a una velocidad promedio de $84\\,\\text{km h}^{-1}$.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(a)</span><strong>Halle</strong> el tiempo (en horas) que se tarda en ir de $\\text{A}$ a $\\text{B}$ sabiendo que:
        </div>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;">
          <span class="subapartado-letra">(i)</span>De $\\text{A}$ a $\\text{P}$ se va en barco y de $\\text{P}$ a $\\text{B}$ se va en autobús.
        </div>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;">
          <span class="subapartado-letra">(ii)</span>El barco va directamente a $\\text{B}$.
        </div>
        <span class="puntos">[4]</span>
      </div>

      <p>
        Hay un punto $\\text{D}$, situado en la carretera que va de $\\text{P}$ a $\\text{B}$, tal que $\\text{BD} = x\\,\\text{km}$. El barco va de $\\text{A}$ a $\\text{D}$, y el autobús va de $\\text{D}$ a $\\text{B}$.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(b)</span>
        </div>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;">
          <span class="subapartado-letra">(i)</span><strong>Halle</strong> una expresión en función de $x$ que dé el tiempo $T$ que se tarda en ir de $\\text{A}$ a $\\text{B}$ pasando por $\\text{D}$.
        </div>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;">
          <span class="subapartado-letra">(ii)</span><strong>Halle</strong> el valor de $x$ para el cual $T$ es mínimo.
        </div>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;">
          <span class="subapartado-letra">(iii)</span><strong>Escriba</strong> el valor mínimo de $T$.
        </div>
        <span class="puntos">[6]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(c)</span>Para hacer una excursión hay que alquilar el barco y el autobús. El costo de alquilar el barco es de $200$ dólares estadounidenses (USD) por hora y el costo de alquilar el autobús es de $\\text{USD } 150$ por hora.
        </div>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;">
          <span class="subapartado-letra">(i)</span><strong>Halle</strong> el nuevo valor de $x$ para el cual el costo total ($C$) del viaje de $\\text{A}$ a $\\text{B}$ pasando por $\\text{D}$ es mínimo.
        </div>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;">
          <span class="subapartado-letra">(ii)</span><strong>Escriba</strong> el costo total mínimo de este viaje.
        </div>
        <span class="puntos">[4]</span>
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
