import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de Venn, probabilidad condicionada y árbol",
    tipo: 1,
    puntos: 13,
    traza: "2016MAYMSL01-TZ2-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">SECCIÓN B</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en hojas aparte (cuadernillo de respuestas). Empiece una página nueva para cada respuesta.</p>

      <span class="traza-tag">2016MAYMSL01-TZ2-08</span>
      </div>

      <p>En una clase de $21$ alumnos, $12$ tienen un portátil, $10$ tienen una tableta y $3$ no tienen ninguno de los dos. El siguiente diagrama de Venn muestra los sucesos «tener un portátil» y «tener una tableta». Los valores $p$, $q$, $r$ y $s$ representan números de alumnos.</p>

      <div class="figura-centrada">
        <tlacuache-venn ancho="340" n="2" conjuntos="'portátil','tableta'" s1="p" s2="r" s3="q" s4="s"></tlacuache-venn>
      </div>

      <div class="inciso">
        <div class="inciso-texto">(a) (i) <strong>Escriba</strong> el valor de $p$.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subinciso">
        <div class="inciso-texto">(ii) <strong>Halle</strong> el valor de $q$.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subinciso">
        <div class="inciso-texto">(iii) <strong>Escriba</strong> el valor de $r$ y el de $s$.</div>
        <div class="inciso-puntos">[5]</div>
      </div>

      <div class="inciso">
        <div class="inciso-texto">(b) Se selecciona al azar un alumno de la clase.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subinciso">
        <div class="inciso-texto">(i) <strong>Escriba</strong> la probabilidad de que este alumno tenga un portátil.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subinciso">
        <div class="inciso-texto">(ii) <strong>Halle</strong> la probabilidad de que este alumno tenga un portátil o una tableta, pero no ambos.</div>
        <div class="inciso-puntos">[4]</div>
      </div>

      <div class="inciso">
        <div class="inciso-texto">(c) Se seleccionan al azar dos alumnos de la clase. Sea $L$ el suceso «un alumno tiene un portátil».</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subinciso">
        <div class="inciso-texto">(i) <strong>Copie y complete</strong> el siguiente diagrama de árbol.</div>
        <div class="inciso-puntos"></div>
      </div>

      <div class="figura-centrada">
        <svg width="320" height="190" viewBox="0 0 320 190" aria-label="Diagrama de árbol">
          <text x="85" y="16" text-anchor="middle" font-family="Arial, sans-serif" font-size="11">Primer alumno</text>
          <text x="225" y="16" text-anchor="middle" font-family="Arial, sans-serif" font-size="11">Segundo alumno</text>

          <!-- Ramas 1er alumno -->
          <line x1="35" y1="100" x2="115" y2="62" stroke="#111" stroke-width="1.2"/>
          <line x1="35" y1="100" x2="115" y2="138" stroke="#111" stroke-width="1.2"/>
          <text x="122" y="66" font-family="Georgia, serif" font-style="italic" font-size="13">L</text>
          <text x="122" y="142" font-family="Georgia, serif" font-style="italic" font-size="13">L'</text>
          <!-- Hueco superior y 9/21 inferior -->
          <line x1="56" y1="70" x2="82" y2="70" stroke="#111" stroke-width="1"/>
          <text x="68" y="130" text-anchor="middle" font-family="Georgia, serif" font-size="11">9</text>
          <line x1="60" y1="134" x2="76" y2="134" stroke="#111" stroke-width="0.9"/>
          <text x="68" y="146" text-anchor="middle" font-family="Georgia, serif" font-size="11">21</text>

          <!-- Ramas 2do alumno desde L -->
          <line x1="168" y1="62" x2="248" y2="34" stroke="#111" stroke-width="1.2"/>
          <line x1="168" y1="62" x2="248" y2="90" stroke="#111" stroke-width="1.2"/>
          <text x="256" y="38" font-family="Georgia, serif" font-style="italic" font-size="13">L</text>
          <text x="256" y="94" font-family="Georgia, serif" font-style="italic" font-size="13">L'</text>
          <!-- 11/20 y 9/20 -->
          <text x="198" y="34" text-anchor="middle" font-family="Georgia, serif" font-size="11">11</text>
          <line x1="189" y1="38" x2="207" y2="38" stroke="#111" stroke-width="0.9"/>
          <text x="198" y="50" text-anchor="middle" font-family="Georgia, serif" font-size="11">20</text>
          <text x="198" y="88" text-anchor="middle" font-family="Georgia, serif" font-size="11">9</text>
          <line x1="189" y1="92" x2="207" y2="92" stroke="#111" stroke-width="0.9"/>
          <text x="198" y="104" text-anchor="middle" font-family="Georgia, serif" font-size="11">20</text>

          <!-- Ramas 2do alumno desde L' -->
          <line x1="168" y1="138" x2="248" y2="112" stroke="#111" stroke-width="1.2"/>
          <line x1="168" y1="138" x2="248" y2="168" stroke="#111" stroke-width="1.2"/>
          <text x="256" y="116" font-family="Georgia, serif" font-style="italic" font-size="13">L</text>
          <text x="256" y="172" font-family="Georgia, serif" font-style="italic" font-size="13">L'</text>
          <!-- Dos huecos -->
          <line x1="184" y1="120" x2="210" y2="120" stroke="#111" stroke-width="1"/>
          <line x1="184" y1="168" x2="210" y2="168" stroke="#111" stroke-width="1"/>
        </svg>
      </div>

      <div class="inciso subinciso">
        <div class="inciso-texto">(ii) <strong>Escriba</strong> la probabilidad de que el segundo alumno tenga un portátil sabiendo que el primero tiene un portátil.</div>
        <div class="inciso-puntos">[4]</div>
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
