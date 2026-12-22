import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de árbol y binomial en pruebas antidopaje",
    tipo: 1,
    puntos: 17,
    traza: "2023MAYAISL02-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un gran torneo deportivo internacional realiza pruebas a sus atletas para detectar sustancias prohibidas. Un resultado positivo se interpreta como que el atleta consume sustancias prohibidas. Un resultado negativo significa que no las consume.</p>
      <p>Se estima que la probabilidad de que un atleta consuma sustancias prohibidas es $0.06$.</p>
      <p>Si un atleta <strong>consume</strong> sustancias prohibidas, la probabilidad de que dé positivo en la prueba es $0.71$.</p>
      <p>Si un atleta <strong>no consume</strong> sustancias prohibidas, la probabilidad de que dé negativo en la prueba es $0.98$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Con la información dada, <strong>copie</strong> (en su cuadernillo de respuestas) y complete el siguiente diagrama de árbol.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="460" height="230" viewBox="0 0 460 230" xmlns="http://www.w3.org/2000/svg" font-family="Arial, Helvetica, sans-serif" font-size="13">
          <!-- Primera ramificación -->
          <line x1="30" y1="115" x2="120" y2="60" stroke="#111" stroke-width="1.5"/>
          <line x1="30" y1="115" x2="120" y2="170" stroke="#111" stroke-width="1.5"/>
          <!-- Línea vacía arriba -->
          <line x1="45" y1="78" x2="80" y2="78" stroke="#111" stroke-width="1.2"/>
          <!-- 0.06 abajo -->
          <text x="48" y="160" fill="#111">0.06</text>

          <!-- Etiquetas intermedias -->
          <text x="128" y="50" fill="#111">no consume</text>
          <text x="128" y="66" fill="#111">sustancias</text>
          <text x="128" y="82" fill="#111">prohibidas</text>

          <text x="128" y="162" fill="#111">consume</text>
          <text x="128" y="178" fill="#111">sustancias</text>
          <text x="128" y="194" fill="#111">prohibidas</text>

          <!-- Segunda ramificación arriba -->
          <line x1="215" y1="60" x2="310" y2="25" stroke="#111" stroke-width="1.5"/>
          <line x1="215" y1="60" x2="310" y2="95" stroke="#111" stroke-width="1.5"/>
          <line x1="230" y1="35" x2="265" y2="35" stroke="#111" stroke-width="1.2"/>
          <line x1="230" y1="90" x2="265" y2="90" stroke="#111" stroke-width="1.2"/>

          <!-- Segunda ramificación abajo -->
          <line x1="215" y1="170" x2="310" y2="135" stroke="#111" stroke-width="1.5"/>
          <line x1="215" y1="170" x2="310" y2="205" stroke="#111" stroke-width="1.5"/>
          <text x="235" y="146" fill="#111">0.71</text>
          <line x1="230" y1="202" x2="265" y2="202" stroke="#111" stroke-width="1.2"/>

          <!-- Etiquetas finales -->
          <text x="318" y="30" fill="#111">da positivo</text>
          <text x="318" y="100" fill="#111">da negativo</text>
          <text x="318" y="140" fill="#111">da positivo</text>
          <text x="318" y="210" fill="#111">da negativo</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) (i) <strong>Determine</strong> la probabilidad de que un atleta elegido al azar no consuma sustancias prohibidas y dé negativo en la prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) Si se eligen dos atletas al azar, <strong>calcule</strong> la probabilidad de que ambos no consuman sustancias prohibidas y ambos den negativo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) (i) <strong>Calcule</strong> la probabilidad de que un atleta elegido al azar reciba un resultado de prueba <strong>incorrecto</strong>.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) Se selecciona una muestra aleatoria de $1300$ atletas del torneo para realizarles la prueba. <strong>Calcule</strong> el número esperado de atletas de la muestra que recibirán un resultado de prueba incorrecto.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>

      <p>El Equipo X compite en el torneo. Hay $20$ atletas en este equipo. Se sabe que ninguno de los atletas del Equipo X consume sustancias prohibidas.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Calcule</strong> la probabilidad de que ninguno de los atletas del Equipo X dé positivo en la prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Determine</strong> la probabilidad de que más de $2$ atletas del Equipo X den positivo en la prueba.</div>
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
