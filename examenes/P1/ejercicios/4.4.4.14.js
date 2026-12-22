import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de Venn y operaciones de conjuntos en deportes",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYStudiesSL01-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El colegio Dune Canyon High School organiza su <strong>año escolar</strong> en tres trimestres: otoño ($F$), invierno ($W$) y primavera ($S$). El colegio ofrece una variedad de actividades deportivas durante y fuera del año escolar.</p>
      <p>Las actividades ofrecidas por el colegio se resumen en el siguiente diagrama de Venn.</p>

      <div class="diagrama-centro">
        <svg width="520" height="310" viewBox="0 0 520 310" xmlns="http://www.w3.org/2000/svg" style="font-family: Arial, Helvetica, sans-serif; font-size: 12px;">
          <!-- Marco U -->
          <rect x="30" y="10" width="470" height="290" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="12" y="25" font-style="italic" font-size="14" font-family="Georgia, serif">U</text>

          <!-- Círculos F, W, S -->
          <circle cx="205" cy="112" r="92" fill="none" stroke="#111" stroke-width="1.2"/>
          <circle cx="325" cy="112" r="92" fill="none" stroke="#111" stroke-width="1.2"/>
          <circle cx="265" cy="198" r="92" fill="none" stroke="#111" stroke-width="1.2"/>

          <!-- Etiquetas de conjuntos -->
          <text x="120" y="42" font-style="italic" font-size="14" font-family="Georgia, serif">F</text>
          <text x="405" y="42" font-style="italic" font-size="14" font-family="Georgia, serif">W</text>
          <text x="348" y="286" font-style="italic" font-size="14" font-family="Georgia, serif">S</text>

          <!-- F solamente -->
          <text x="165" y="92" text-anchor="middle">voleibol</text>
          <text x="165" y="108" text-anchor="middle">golf</text>

          <!-- F ∩ W \\ S -->
          <text x="265" y="88" text-anchor="middle">fútbol</text>

          <!-- W solamente -->
          <text x="365" y="76" text-anchor="middle">hockey sobre hielo</text>
          <text x="365" y="92" text-anchor="middle">esquí</text>
          <text x="365" y="108" text-anchor="middle">patinaje sobre hielo</text>

          <!-- F ∩ W ∩ S -->
          <text x="265" y="132" text-anchor="middle">gimnasia</text>
          <text x="265" y="147" text-anchor="middle">natación</text>

          <!-- F ∩ S \\ W -->
          <text x="210" y="182" text-anchor="middle">ciclismo</text>

          <!-- W ∩ S \\ F -->
          <text x="322" y="176" text-anchor="middle">escalada en roca</text>
          <text x="322" y="191" text-anchor="middle">baloncesto</text>

          <!-- S solamente -->
          <text x="265" y="226" text-anchor="middle">sóftbol</text>
          <text x="265" y="241" text-anchor="middle">bádminton</text>
          <text x="265" y="256" text-anchor="middle">atletismo</text>
          <text x="265" y="271" text-anchor="middle">tenis</text>

          <!-- Fuera de los círculos -->
          <text x="82" y="236" text-anchor="middle">tiro con arco</text>
          <text x="120" y="262" text-anchor="middle">béisbol</text>
          <text x="422" y="242" text-anchor="middle">kayak</text>
          <text x="422" y="272" text-anchor="middle">surf</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> el número de actividades deportivas ofrecidas por el colegio durante su <strong>año escolar</strong>.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Determine</strong> si la escalada en roca es ofrecida por el colegio en el trimestre de otoño.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong></div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) los elementos del conjunto $F \\cap W'$;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) $n(W \\cap S)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Escriba</strong>, en términos de $F$, $W$ y $S$, una expresión para el conjunto que contiene únicamente tiro con arco, béisbol, kayak y surf.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
        <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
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
