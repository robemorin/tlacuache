import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de Venn, probabilidad e independencia (Parque)",
    tipo: 1,
    puntos: 12,
    traza: "2020NOVStudiesSL02-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        En una excursión escolar, $100$ alumnos visitaron un parque de atracciones. Las principales atracciones del parque son las montañas rusas ($R$), los toboganes de agua ($W$), y las atracciones de realidad virtual ($V$).
      </p>
      <p>A los alumnos les preguntaron en cuáles de esas atracciones se habían montado. Los resultados se muestran en el siguiente diagrama de Venn.</p>

      <div class="diagrama-centro">
        <svg width="360" height="230" viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif;">
          <!-- Universo -->
          <rect x="40" y="15" width="280" height="200" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="20" y="28" font-style="italic" font-size="15">U</text>
          <!-- Círculos -->
          <circle cx="145" cy="95" r="62" fill="none" stroke="#111" stroke-width="1.3"/>
          <circle cx="215" cy="95" r="62" fill="none" stroke="#111" stroke-width="1.3"/>
          <circle cx="180" cy="145" r="60" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Etiquetas de conjuntos -->
          <text x="95" y="42" font-style="italic" font-size="15">R</text>
          <text x="255" y="42" font-style="italic" font-size="15">W</text>
          <text x="205" y="210" font-style="italic" font-size="15">V</text>
          <!-- Regiones -->
          <text x="120" y="82" text-anchor="middle" font-size="15">32</text>
          <text x="180" y="76" text-anchor="middle" font-size="15">9</text>
          <text x="238" y="82" text-anchor="middle" font-style="italic" font-size="15">a</text>
          <text x="180" y="114" text-anchor="middle" font-size="15">5</text>
          <text x="148" y="132" text-anchor="middle" font-size="15">12</text>
          <text x="212" y="132" text-anchor="middle" font-size="15">10</text>
          <text x="180" y="176" text-anchor="middle" font-size="15">18</text>
          <text x="288" y="198" text-anchor="middle" font-style="italic" font-size="15">b</text>
        </svg>
      </div>

      <p>Hubo $74$ alumnos que se montaron en las montañas rusas o en los toboganes de agua.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) (i) <strong>Halle</strong> el valor de $a$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Halle</strong> el valor de $b$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el número de alumnos que se montaron al menos en dos tipos distintos de atracciones.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> el valor de $n(R \\cap W)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> la probabilidad de que un alumno elegido al azar se haya montado en:</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) las montañas rusas;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) las atracciones de realidad virtual.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>A partir de lo anterior, determine</strong> si los sucesos de los <strong>subapartados (d)(i)</strong> y <strong>(d)(ii)</strong> son independientes. <strong>Justifique</strong> su razonamiento.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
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
