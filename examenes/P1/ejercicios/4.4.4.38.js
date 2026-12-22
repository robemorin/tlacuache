import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de árbol y probabilidad condicionada con dos bolsas",
    tipo: 1,
    puntos: 14,
    traza: "2012MAYMSL01-TZ2-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p class="nota-no-escribir"><strong>${i}.</strong> NO escriba soluciones en esta página.</p>

      <p>La bolsa A contiene tres bolas blancas y cuatro bolas rojas. Se eligen dos bolas al azar sin reposición.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp;(i) &nbsp;<strong>Copie</strong> y complete el siguiente diagrama de árbol. <em>(No escriba en esta página.)</em></div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="380" height="210" viewBox="0 0 380 210" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
          <!-- Ramas nivel 1 -->
          <line x1="40" y1="105" x2="140" y2="55" stroke="#111" stroke-width="1.4"/>
          <line x1="40" y1="105" x2="140" y2="155" stroke="#111" stroke-width="1.4"/>
          <!-- Etiquetas nivel 1 -->
          <text x="82" y="62" text-anchor="middle">3</text>
          <line x1="74" y1="67" x2="90" y2="67" stroke="#111" stroke-width="1"/>
          <text x="82" y="80" text-anchor="middle">7</text>

          <text x="82" y="138" text-anchor="middle">4</text>
          <line x1="74" y1="143" x2="90" y2="143" stroke="#111" stroke-width="1"/>
          <text x="82" y="156" text-anchor="middle">7</text>

          <text x="148" y="59">Blanca</text>
          <text x="148" y="159">Roja</text>

          <!-- Ramas nivel 2 (desde Blanca) -->
          <line x1="198" y1="55" x2="298" y2="25" stroke="#111" stroke-width="1.4"/>
          <line x1="198" y1="55" x2="298" y2="85" stroke="#111" stroke-width="1.4"/>
          <text x="242" y="22" text-anchor="middle">2</text>
          <line x1="234" y1="27" x2="250" y2="27" stroke="#111" stroke-width="1"/>
          <text x="242" y="40" text-anchor="middle">6</text>
          <line x1="226" y1="88" x2="256" y2="88" stroke="#111" stroke-width="1.2"/>
          <text x="306" y="29">Blanca</text>
          <text x="306" y="89">Roja</text>

          <!-- Ramas nivel 2 (desde Roja) -->
          <line x1="188" y1="155" x2="298" y2="125" stroke="#111" stroke-width="1.4"/>
          <line x1="188" y1="155" x2="298" y2="185" stroke="#111" stroke-width="1.4"/>
          <line x1="226" y1="128" x2="256" y2="128" stroke="#111" stroke-width="1.2"/>
          <line x1="226" y1="188" x2="256" y2="188" stroke="#111" stroke-width="1.2"/>
          <text x="306" y="129">Blanca</text>
          <text x="306" y="189">Roja</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="subapartado">(ii) &nbsp;<strong>Halle</strong> la probabilidad de que se elijan dos bolas blancas.</span></div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>

      <p>La bolsa B contiene cuatro bolas blancas y tres bolas rojas. Cuando se eligen dos bolas al azar sin reposición de la bolsa B, la probabilidad de que ambas sean blancas es $\\dfrac{2}{7}$.</p>
      <p>Se lanza un dado estándar. Si se obtiene $1$ o $2$, se eligen dos bolas sin reposición de la bolsa A; en caso contrario, se eligen de la bolsa B.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp;<strong>Halle</strong> la probabilidad de que las dos bolas sean blancas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp;Dado que ambas bolas son blancas, <strong>halle</strong> la probabilidad de que hayan sido elegidas de la bolsa A.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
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
