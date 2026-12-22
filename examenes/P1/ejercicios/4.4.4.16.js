import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de árbol y probabilidad inversa (puntualidad)",
    tipo: 1,
    puntos: 6,
    traza: "2016NOVStudiesSL01-TZ0-12"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En los días de trabajo, la probabilidad de que el Sr. Van Winkel se despierte temprano es igual a $\\dfrac{4}{5}$. Si se despierta temprano, la probabilidad de que llegue puntual al trabajo es igual a $p$. Si se despierta tarde, la probabilidad de que llegue puntual al trabajo es igual a $\\dfrac{1}{4}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Complete</strong> el siguiente diagrama de árbol.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="diagrama-centro">
        <svg width="460" height="210" viewBox="0 0 460 210" xmlns="http://www.w3.org/2000/svg">
          <!-- Primera ramificación -->
          <line x1="40" y1="105" x2="125" y2="55" stroke="#111" stroke-width="1.4"/>
          <line x1="40" y1="105" x2="125" y2="155" stroke="#111" stroke-width="1.4"/>
          <!-- Fracciones 4/5 y 1/5 -->
          <text x="72" y="66" font-family="Georgia, serif" font-size="12" fill="#111" text-anchor="middle">4</text>
          <line x1="65" y1="70" x2="79" y2="70" stroke="#111" stroke-width="1"/>
          <text x="72" y="83" font-family="Georgia, serif" font-size="12" fill="#111" text-anchor="middle">5</text>

          <text x="72" y="140" font-family="Georgia, serif" font-size="12" fill="#111" text-anchor="middle">1</text>
          <line x1="65" y1="144" x2="79" y2="144" stroke="#111" stroke-width="1"/>
          <text x="72" y="157" font-family="Georgia, serif" font-size="12" fill="#111" text-anchor="middle">5</text>

          <!-- Textos intermedios -->
          <text x="132" y="51" font-family="Arial, sans-serif" font-size="12" fill="#111">se despierta</text>
          <text x="132" y="66" font-family="Arial, sans-serif" font-size="12" fill="#111">temprano</text>
          <text x="132" y="151" font-family="Arial, sans-serif" font-size="12" fill="#111">se despierta</text>
          <text x="132" y="166" font-family="Arial, sans-serif" font-size="12" fill="#111">tarde</text>

          <!-- Segunda ramificación -->
          <line x1="215" y1="55" x2="305" y2="25" stroke="#111" stroke-width="1.4"/>
          <line x1="215" y1="55" x2="305" y2="85" stroke="#111" stroke-width="1.4"/>
          <line x1="215" y1="155" x2="305" y2="125" stroke="#111" stroke-width="1.4"/>
          <line x1="215" y1="155" x2="305" y2="185" stroke="#111" stroke-width="1.4"/>

          <!-- Espacios en blanco para completar -->
          <line x1="235" y1="24" x2="275" y2="24" stroke="#111" stroke-width="1"/>
          <line x1="235" y1="88" x2="275" y2="88" stroke="#111" stroke-width="1"/>
          <line x1="235" y1="124" x2="275" y2="124" stroke="#111" stroke-width="1"/>
          <line x1="235" y1="188" x2="275" y2="188" stroke="#111" stroke-width="1"/>

          <!-- Textos finales -->
          <text x="312" y="22" font-family="Arial, sans-serif" font-size="12" fill="#111">llega puntual</text>
          <text x="312" y="36" font-family="Arial, sans-serif" font-size="12" fill="#111">al trabajo</text>
          <text x="312" y="82" font-family="Arial, sans-serif" font-size="12" fill="#111">llega tarde</text>
          <text x="312" y="96" font-family="Arial, sans-serif" font-size="12" fill="#111">al trabajo</text>
          <text x="312" y="122" font-family="Arial, sans-serif" font-size="12" fill="#111">llega puntual</text>
          <text x="312" y="136" font-family="Arial, sans-serif" font-size="12" fill="#111">al trabajo</text>
          <text x="312" y="182" font-family="Arial, sans-serif" font-size="12" fill="#111">llega tarde</text>
          <text x="312" y="196" font-family="Arial, sans-serif" font-size="12" fill="#111">al trabajo</text>
        </svg>
      </div>

      <p>La probabilidad de que el Sr. Van Winkel llegue puntual al trabajo es igual a $\\dfrac{3}{5}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $p$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas para (b):</div>
        <tlacuache-renglon n="8" color="gray" alto="28"></tlacuache-renglon>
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
