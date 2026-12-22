import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de árbol y probabilidad sin reposición (discos)",
    tipo: 1,
    puntos: 6,
    traza: "2018NOVStudiesSL01-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una bolsa contiene $5$ discos rojos y $3$ azules. Todos ellos son idénticos excepto por el color. En primer lugar, Priyanka coge al azar un disco de la bolsa y, a continuación, Jorgé coge al azar un disco de la bolsa.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Complete</strong> el diagrama de árbol.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="diagrama-centro">
        <svg width="460" height="230" viewBox="0 0 460 230" xmlns="http://www.w3.org/2000/svg" style="border: 1px solid #cbd5e1; background: #fff;">
          <!-- Títulos -->
          <text x="140" y="25" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">Disco de</text>
          <text x="140" y="42" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">Priyanka</text>
          <text x="290" y="25" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">Disco de</text>
          <text x="290" y="42" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">Jorgé</text>

          <!-- Nivel 1 -->
          <line x1="90" y1="130" x2="180" y2="90" stroke="#111" stroke-width="1.4"/>
          <line x1="90" y1="130" x2="180" y2="170" stroke="#111" stroke-width="1.4"/>
          <text x="188" y="94" font-family="Arial, sans-serif" font-size="13">rojo</text>
          <text x="188" y="174" font-family="Arial, sans-serif" font-size="13">azul</text>

          <!-- Probabilidad 5/8 -->
          <text x="122" y="96" font-family="Georgia, serif" font-size="13" text-anchor="middle">5</text>
          <line x1="112" y1="101" x2="132" y2="101" stroke="#111" stroke-width="1"/>
          <text x="122" y="115" font-family="Georgia, serif" font-size="13" text-anchor="middle">8</text>
          <!-- Espacio en blanco nivel 1 inferior -->
          <line x1="105" y1="168" x2="145" y2="168" stroke="#111" stroke-width="1"/>

          <!-- Nivel 2 superior -->
          <line x1="230" y1="90" x2="320" y2="62" stroke="#111" stroke-width="1.4"/>
          <line x1="230" y1="90" x2="320" y2="115" stroke="#111" stroke-width="1.4"/>
          <text x="328" y="66" font-family="Arial, sans-serif" font-size="13">rojo</text>
          <text x="328" y="119" font-family="Arial, sans-serif" font-size="13">azul</text>

          <!-- Probabilidad 4/7 -->
          <text x="270" y="60" font-family="Georgia, serif" font-size="13" text-anchor="middle">4</text>
          <line x1="260" y1="65" x2="280" y2="65" stroke="#111" stroke-width="1"/>
          <text x="270" y="79" font-family="Georgia, serif" font-size="13" text-anchor="middle">7</text>
          <!-- Espacio en blanco nivel 2 -->
          <line x1="255" y1="114" x2="295" y2="114" stroke="#111" stroke-width="1"/>

          <!-- Nivel 2 inferior -->
          <line x1="230" y1="170" x2="320" y2="145" stroke="#111" stroke-width="1.4"/>
          <line x1="230" y1="170" x2="320" y2="200" stroke="#111" stroke-width="1.4"/>
          <text x="328" y="149" font-family="Arial, sans-serif" font-size="13">rojo</text>
          <text x="328" y="204" font-family="Arial, sans-serif" font-size="13">azul</text>

          <!-- Espacios en blanco nivel 2 inferior -->
          <line x1="255" y1="145" x2="295" y2="145" stroke="#111" stroke-width="1"/>
          <line x1="255" y1="200" x2="295" y2="200" stroke="#111" stroke-width="1"/>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la probabilidad de que Jorgé saque un disco rojo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuesta:</div>
        <tlacuache-renglon n="9" color="gray" alto="27"></tlacuache-renglon>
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
