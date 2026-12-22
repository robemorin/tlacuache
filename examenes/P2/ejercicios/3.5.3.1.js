import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.3. Área de coronas circulares",
    titulo: "Trigonometría, arcos y corona circular en pista ciclismo",
    tipo: 1,
    puntos: 15,
    traza: "2023NOVAISL02-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Ansel está diseñando una pista de carreras para un club local de ciclismo. El siguiente diagrama muestra una porción incompleta de la pista.
      </p>
      <p>
        Ansel quiere diseñar la pista de modo que el borde interior sea una curva suave desde el punto $A$ hasta el punto $B$, y el otro borde sea una curva suave desde el punto $C$ hasta el punto $D$. La distancia entre los puntos $A$ y $B$ es de $90$ metros.
      </p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">el diagrama no está a escala</div>
        <svg width="420" height="145" viewBox="0 0 420 145" xmlns="http://www.w3.org/2000/svg" font-family="Arial, Helvetica, sans-serif" font-size="13">
          <!-- Tramo izquierdo de la pista -->
          <polygon points="85,125 142,40 158,52 101,137" fill="#9ca3af" stroke="#111" stroke-width="1.2"/>
          <line x1="93" y1="131" x2="150" y2="46" stroke="#fff" stroke-width="1" stroke-dasharray="5,4"/>
          <!-- Tramo derecho de la pista -->
          <polygon points="335,125 278,40 262,52 319,137" fill="#9ca3af" stroke="#111" stroke-width="1.2"/>
          <line x1="327" y1="131" x2="270" y2="46" stroke="#fff" stroke-width="1" stroke-dasharray="5,4"/>
          <!-- Línea punteada B-M-A -->
          <line x1="158" y1="52" x2="262" y2="52" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>
          <!-- Puntos B, M, A -->
          <circle cx="158" cy="52" r="2.8" fill="#111"/>
          <circle cx="210" cy="52" r="2.8" fill="#111"/>
          <circle cx="262" cy="52" r="2.8" fill="#111"/>
          <!-- Etiquetas -->
          <text x="142" y="34" text-anchor="middle">D</text>
          <text x="163" y="45" text-anchor="middle">B</text>
          <text x="210" y="44" text-anchor="middle">M</text>
          <text x="257" y="45" text-anchor="middle">A</text>
          <text x="278" y="34" text-anchor="middle">C</text>
          <!-- Cota 90 metros -->
          <line x1="158" y1="58" x2="262" y2="58" stroke="#111" stroke-width="0.9"/>
          <polygon points="158,58 164,55 164,61" fill="#111"/>
          <polygon points="262,58 256,55 256,61" fill="#111"/>
          <text x="210" y="74" text-anchor="middle" font-size="12">90 metros</text>
          <!-- Etiquetas pista -->
          <text x="95" y="72" text-anchor="end" font-size="12">pista</text>
          <line x1="98" y1="68" x2="122" y2="68" stroke="#111" stroke-width="0.9"/>
          <text x="325" y="72" text-anchor="start" font-size="12">pista</text>
          <line x1="322" y1="68" x2="298" y2="68" stroke="#111" stroke-width="0.9"/>
        </svg>
      </div>

      <p>Para crear una curva suave, Ansel primero camina hasta $M$, el punto medio de $[AB]$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la longitud de $[BM]$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>
        Luego, Ansel camina $32$ metros en una dirección perpendicular a $[AB]$ para ir desde el punto $M$ hasta el punto $E$. El punto $E$ es el centro de un círculo cuyo arco formará la curva suave entre los puntos $A$ y $B$ en la pista, tal como se muestra en el siguiente diagrama.
      </p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">el diagrama no está a escala</div>
        <svg width="420" height="175" viewBox="0 0 420 175" xmlns="http://www.w3.org/2000/svg" font-family="Arial, Helvetica, sans-serif" font-size="13">
          <!-- Arco exterior C-D y arco interior A-B centrados en E(210, 128) -->
          <!-- Radio interior ~ 68, radio exterior ~ 86 -->
          <path d="M 158,84 A 68,68 0 0,1 262,84" fill="none" stroke="#111" stroke-width="1.3"/>
          <path d="M 142,72 A 88,88 0 0,1 278,72" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Tramo izquierdo -->
          <polygon points="85,157 142,72 158,84 101,169" fill="#9ca3af" stroke="#111" stroke-width="1.2"/>
          <line x1="93" y1="163" x2="150" y2="78" stroke="#fff" stroke-width="1" stroke-dasharray="5,4"/>
          <!-- Tramo derecho -->
          <polygon points="335,157 278,72 262,84 319,169" fill="#9ca3af" stroke="#111" stroke-width="1.2"/>
          <line x1="327" y1="163" x2="270" y2="78" stroke="#fff" stroke-width="1" stroke-dasharray="5,4"/>
          <!-- Líneas punteadas B-M-A, B-E, M-E, A-E -->
          <line x1="158" y1="84" x2="262" y2="84" stroke="#111" stroke-width="1.1" stroke-dasharray="4,4"/>
          <line x1="158" y1="84" x2="210" y2="128" stroke="#111" stroke-width="1.1" stroke-dasharray="4,4"/>
          <line x1="210" y1="84" x2="210" y2="128" stroke="#111" stroke-width="1.1" stroke-dasharray="4,4"/>
          <line x1="262" y1="84" x2="210" y2="128" stroke="#111" stroke-width="1.1" stroke-dasharray="4,4"/>
          <!-- Puntos -->
          <circle cx="158" cy="84" r="2.8" fill="#111"/>
          <circle cx="210" cy="84" r="2.8" fill="#111"/>
          <circle cx="262" cy="84" r="2.8" fill="#111"/>
          <circle cx="210" cy="128" r="2.8" fill="#111"/>
          <!-- Etiquetas -->
          <text x="142" y="66" text-anchor="middle">D</text>
          <text x="163" y="78" text-anchor="middle">B</text>
          <text x="210" y="77" text-anchor="middle">M</text>
          <text x="257" y="78" text-anchor="middle">A</text>
          <text x="278" y="66" text-anchor="middle">C</text>
          <text x="210" y="145" text-anchor="middle">E</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) (i) <strong>Halle</strong> la longitud de $[BE]$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Halle</strong> $B\\widehat{E}M$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>A partir de lo anterior</strong>, halle la longitud del arco $AB$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>
        El borde exterior de la pista, desde $C$ hasta $D$, es también un arco circular con centro $E$, de modo que la pista tiene $4$ metros de ancho.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Calcule</strong> el área de la porción curva de la pista, $ABDC$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>La base de la pista se construirá con hormigón de $15\\text{ cm}$ de profundidad.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Calcule</strong> el volumen de hormigón necesario para construir la porción curva de la pista.</div>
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
