import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.4. Modelos exponenciales",
    seccion: "2.4.1. Funciones de crecimiento y decaimiento exponencial",
    titulo: "Volumen de cilindro y esfera, y decaimiento exponencial",
    tipo: 1,
    puntos: 15,
    traza: "2017MAYStudiesSL02-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un molde para hornear una pizza tiene forma de cilindro. El molde tiene un diámetro de $35\\text{ cm}$ y una altura de $0.5\\text{ cm}$.</p>

      <div class="diagrama-centro">
        <div class="no-escala">el diagrama no está a escala</div>
        <svg width="360" height="115" viewBox="0 0 360 115" aria-label="Molde cilíndrico para pizza">
          <defs>
            <marker id="arrow2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#111"/>
            </marker>
          </defs>
          <!-- Cuerpo del cilindro -->
          <path d="M 40,42 L 40,62 A 120,22 0 0 0 280,62 L 280,42 Z" fill="#ffffff" stroke="#111" stroke-width="1.4"/>
          <!-- Cara superior (interior) -->
          <ellipse cx="160" cy="42" rx="120" ry="22" fill="#b8bcc2" stroke="#111" stroke-width="1.4"/>
          <!-- Borde interior sutil -->
          <path d="M 44,44 A 116,19 0 0 1 276,44" fill="none" stroke="#475569" stroke-width="1.1"/>
          <!-- Cota diámetro 35 cm -->
          <line x1="40" y1="96" x2="280" y2="96" stroke="#111" stroke-width="1.1" marker-start="url(#arrow2)" marker-end="url(#arrow2)"/>
          <text x="160" y="91" text-anchor="middle" font-family="Georgia, serif" font-size="13">35 cm</text>
          <!-- Cota altura 0.5 cm -->
          <line x1="292" y1="42" x2="292" y2="62" stroke="#111" stroke-width="1.1" marker-start="url(#arrow2)" marker-end="url(#arrow2)"/>
          <text x="300" y="57" font-family="Georgia, serif" font-size="13">0.5 cm</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> el volumen de este molde.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Un chef tenía suficiente masa de pizza para llenar exactamente el molde. La masa tenía forma de esfera.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el radio de la esfera en $\\text{cm}$, aproximado a una cifra decimal.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>La pizza se horneó en un horno caliente. Una vez sacada del horno, la pizza se colocó en un comedor.</p>
      <p>La temperatura, $P$, de la pizza, en grados Celsius, $^\\circ\\text{C}$, puede modelarse mediante</p>
      $$P(t) = a(2.06)^{-t} + 19, \\quad t \\ge 0$$
      <p>donde $a$ es una constante y $t$ es el tiempo, en minutos, transcurrido desde que la pizza se sacó del horno.</p>
      <p>Cuando la pizza se sacó del horno, su temperatura era $230\\,^\\circ\\text{C}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor de $a$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> la temperatura que tendrá la pizza $5$ minutos después de haberla sacado del horno.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>La pizza se puede comer una vez que su temperatura desciende a $45\\,^\\circ\\text{C}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Calcule</strong>, aproximando al segundo más cercano, el tiempo transcurrido desde que la pizza se sacó del horno hasta que se puede comer.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) En el contexto de este modelo, <strong>indique</strong> qué representa el valor $19$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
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
