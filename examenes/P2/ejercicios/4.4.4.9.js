import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de Venn, conjuntos y probabilidad condicionada",
    tipo: 1,
    puntos: 14,
    traza: "2018NOVStudiesSL02-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Hay 160 alumnos que asisten a un colegio bilingüe, en el que los alumnos reciben las clases o solo en español o solo en inglés.
      </p>
      <p>
        Se llevó a cabo una encuesta para averiguar cuántos alumnos estaban estudiando Biología o Matemáticas. Los resultados se muestran en el siguiente diagrama de Venn.
      </p>
      <p style="margin-left: 24px;">
        El conjunto $S$ representa a aquellos alumnos que <strong>reciben las clases</strong> en español.<br>
        El conjunto $B$ representa a aquellos alumnos que <strong>estudian</strong> Biología.<br>
        El conjunto $M$ representa a aquellos alumnos que <strong>estudian</strong> Matemáticas.
      </p>

      <div class="diagrama-centro">
        <svg width="380" height="295" viewBox="0 0 380 295" xmlns="http://www.w3.org/2000/svg">
          <!-- Rectángulo U -->
          <rect x="35" y="10" width="330" height="275" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="16" y="25" font-family="Georgia, serif" font-style="italic" font-size="15" fill="#111">U</text>
          <!-- Círculo B -->
          <circle cx="145" cy="112" r="88" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="58" y="45" font-family="Georgia, serif" font-style="italic" font-size="15" fill="#111">B</text>
          <!-- Círculo M -->
          <circle cx="255" cy="112" r="88" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="336" y="45" font-family="Georgia, serif" font-style="italic" font-size="15" fill="#111">M</text>
          <!-- Círculo S -->
          <circle cx="200" cy="195" r="85" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="118" y="272" font-family="Georgia, serif" font-style="italic" font-size="15" fill="#111">S</text>

          <!-- Valores en las regiones -->
          <text x="108" y="102" font-family="Georgia, serif" font-size="15" text-anchor="middle" fill="#111">8</text>
          <text x="200" y="82" font-family="Georgia, serif" font-size="15" text-anchor="middle" fill="#111">12</text>
          <text x="292" y="102" font-family="Georgia, serif" font-size="15" text-anchor="middle" fill="#111">20</text>
          <text x="200" y="142" font-family="Georgia, serif" font-size="15" text-anchor="middle" fill="#111">40</text>
          <text x="150" y="172" font-family="Georgia, serif" font-size="15" text-anchor="middle" fill="#111">10</text>
          <text x="250" y="172" font-family="Georgia, serif" font-size="15" text-anchor="middle" fill="#111">28</text>
          <text x="200" y="242" font-family="Georgia, serif" font-size="15" text-anchor="middle" fill="#111">17</text>
          <text x="330" y="242" font-family="Georgia, serif" font-size="15" text-anchor="middle" fill="#111">25</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Halle</strong> el número de alumnos del colegio que
          <div class="subapartado">(i) reciben las clases en español;</div>
          <div class="subapartado">(ii) estudian Matemáticas en inglés;</div>
          <div class="subapartado">(iii) estudian Biología y también Matemáticas.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) <strong>Escriba</strong>
          <div class="subapartado">(i) $n(S \\cap (M \\cup B))$;</div>
          <div class="subapartado">(ii) $n(B \\cap M \\cap S')$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Se escoge al azar a un alumno del colegio.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) <strong>Halle</strong> la probabilidad de que este alumno
          <div class="subapartado">(i) estudie Matemáticas;</div>
          <div class="subapartado">(ii) no estudie ni Biología ni Matemáticas;</div>
          <div class="subapartado">(iii) reciba las clases en español, sabiendo que dicho alumno estudia Biología.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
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
