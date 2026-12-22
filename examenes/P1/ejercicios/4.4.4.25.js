import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de árbol y probabilidad sin reposición",
    tipo: 1,
    puntos: 6,
    traza: "2017NOVMSL01-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">SECCIÓN A</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas. Escriba sus respuestas en las casillas provistas a tal efecto. De ser necesario, se puede continuar desarrollando la respuesta en el espacio que queda debajo de las líneas.</p>

      </div>
      <p>Una bolsa contiene $5$ bolas verdes y $3$ bolas blancas. Se escogen dos bolas al azar y sin reposición.</p>
      <div class="inciso">
        <div class="inciso-texto">(a) &nbsp;<strong>Complete</strong> el siguiente diagrama de árbol.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="figura-box" style="border:1px solid #94a3b8; padding:12px;">
        <svg width="360" height="210" viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
          <!-- First level branches -->
          <line x1="40" y1="105" x2="125" y2="62" stroke="#111" stroke-width="1.4" />
          <line x1="40" y1="105" x2="125" y2="148" stroke="#111" stroke-width="1.4" />
          <!-- Second level from verde -->
          <line x1="180" y1="62" x2="265" y2="26" stroke="#111" stroke-width="1.4" />
          <line x1="180" y1="62" x2="265" y2="92" stroke="#111" stroke-width="1.4" />
          <!-- Second level from blanca -->
          <line x1="180" y1="148" x2="265" y2="118" stroke="#111" stroke-width="1.4" />
          <line x1="180" y1="148" x2="265" y2="184" stroke="#111" stroke-width="1.4" />
          <!-- Labels -->
          <text x="132" y="67" font-family="Georgia, serif" font-size="14" fill="#111">verde</text>
          <text x="132" y="153" font-family="Georgia, serif" font-size="14" fill="#111">blanca</text>
          <text x="272" y="30" font-family="Georgia, serif" font-size="14" fill="#111">verde</text>
          <text x="272" y="96" font-family="Georgia, serif" font-size="14" fill="#111">blanca</text>
          <text x="272" y="122" font-family="Georgia, serif" font-size="14" fill="#111">verde</text>
          <text x="272" y="188" font-family="Georgia, serif" font-size="14" fill="#111">blanca</text>
          <!-- Given probabilities -->
          <text x="72" y="65" font-family="Georgia, serif" font-size="13" fill="#111">5</text>
          <line x1="70" y1="69" x2="82" y2="69" stroke="#111" stroke-width="1" />
          <text x="72" y="82" font-family="Georgia, serif" font-size="13" fill="#111">8</text>

          <text x="72" y="140" font-family="Georgia, serif" font-size="13" fill="#111">3</text>
          <line x1="70" y1="144" x2="82" y2="144" stroke="#111" stroke-width="1" />
          <text x="72" y="157" font-family="Georgia, serif" font-size="13" fill="#111">8</text>

          <text x="210" y="25" font-family="Georgia, serif" font-size="13" fill="#111">4</text>
          <line x1="208" y1="29" x2="220" y2="29" stroke="#111" stroke-width="1" />
          <text x="210" y="42" font-family="Georgia, serif" font-size="13" fill="#111">7</text>

          <!-- Blank lines for student to complete -->
          <line x1="205" y1="90" x2="232" y2="90" stroke="#111" stroke-width="1.2" />
          <line x1="205" y1="122" x2="232" y2="122" stroke="#111" stroke-width="1.2" />
          <line x1="205" y1="184" x2="232" y2="184" stroke="#111" stroke-width="1.2" />
        </svg>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) &nbsp;<strong>Halle</strong> la probabilidad de que exactamente una de las bolas escogidas sea verde.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="continuacion-label">(Continuación pregunta 1)</div>
        <tlacuache-renglon n="15" color="gray" alto="28"></tlacuache-renglon>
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
