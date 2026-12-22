import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de Venn de 3 deportes (Juegos de Invierno)",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYStudiesSL01-TZ1-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un grupo de $60$ aficionados al deporte asistió a los Juegos Olímpicos de Invierno de PyeongChang 2018 para ver diversos eventos deportivos. Los deportes más populares fueron el snowboard ($S$), el patinaje artístico ($F$) y el hockey sobre hielo ($H$).</p>
      <p>Para este grupo de $60$ personas:</p>
      <ul style="margin-top: 4px; margin-bottom: 10px;">
        <li>$4$ no vieron ninguno de los deportes más populares,</li>
        <li>$x$ vieron los tres deportes más populares,</li>
        <li>$9$ vieron solamente snowboard,</li>
        <li>$11$ vieron solamente patinaje artístico,</li>
        <li>$15$ vieron solamente hockey sobre hielo,</li>
        <li>$7$ vieron snowboard y patinaje artístico,</li>
        <li>$13$ vieron patinaje artístico y hockey sobre hielo,</li>
        <li>$11$ vieron snowboard y hockey sobre hielo.</li>
      </ul>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Complete</strong> el diagrama de Venn utilizando la información dada.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="diagrama-centro">
        <svg width="400" height="260" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="10" width="360" height="240" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="32" y="32" font-family="Georgia, serif" font-style="italic" font-size="16">U</text>
          <!-- Círculo S -->
          <circle cx="155" cy="105" r="68" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="82" y="55" font-family="Georgia, serif" font-style="italic" font-size="16">S</text>
          <!-- Círculo F -->
          <circle cx="245" cy="105" r="68" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="315" y="55" font-family="Georgia, serif" font-style="italic" font-size="16">F</text>
          <!-- Círculo H -->
          <circle cx="200" cy="172" r="68" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="275" y="230" font-family="Georgia, serif" font-style="italic" font-size="16">H</text>
          <!-- Intersección central x -->
          <text x="196" y="135" font-family="Georgia, serif" font-style="italic" font-size="15">x</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> el valor de $n((F \\cup H) \\cap S')$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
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
