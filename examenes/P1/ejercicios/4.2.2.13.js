import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.2. Histogramas y diagramas de caja y bigotes",
    titulo: "Diagrama de caja y bigotes: mediana, rango e IQR",
    tipo: 1,
    puntos: 5,
    traza: "2015NOVMSL01-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama de caja y bigotes representa las notas que obtuvieron en un examen un grupo de alumnos.</p>

    <div class="figura">
      <svg width="420" height="105" viewBox="0 0 420 105" xmlns="http://www.w3.org/2000/svg">
        <text x="210" y="18" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13">Notas del examen</text>
        <!-- Bigote izquierdo -->
        <line x1="50" y1="34" x2="50" y2="74" stroke="#111" stroke-width="1.3"/>
        <line x1="50" y1="54" x2="128" y2="54" stroke="#111" stroke-width="1.3"/>
        <!-- Caja -->
        <rect x="128" y="34" width="150" height="40" fill="none" stroke="#111" stroke-width="1.3"/>
        <!-- Mediana -->
        <line x1="180" y1="34" x2="180" y2="74" stroke="#111" stroke-width="1.3"/>
        <!-- Bigote derecho -->
        <line x1="278" y1="54" x2="368" y2="54" stroke="#111" stroke-width="1.3"/>
        <line x1="368" y1="34" x2="368" y2="74" stroke="#111" stroke-width="1.3"/>
        <!-- Etiquetas -->
        <text x="50" y="94" text-anchor="middle" font-family="Georgia, serif" font-size="13">40</text>
        <text x="128" y="94" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="13">d</text>
        <text x="180" y="94" text-anchor="middle" font-family="Georgia, serif" font-size="13">60</text>
        <text x="278" y="94" text-anchor="middle" font-family="Georgia, serif" font-size="13">74</text>
        <text x="368" y="94" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="13">c</text>
      </svg>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; <strong>Escriba</strong> la mediana de las notas obtenidas.</div>
      <div class="inciso-puntos">[1]</div>
    </div>

    <p>El rango de las notas es igual a $47$ puntos, y el rango intercuartil es igual a $22$ puntos.</p>

    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; <strong>Halle</strong> el valor de:</div>
      <div class="inciso-puntos"></div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(i) &nbsp; $c$;</div>
      <div class="inciso-puntos"></div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) &nbsp; $d$.</div>
      <div class="inciso-puntos">[4]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $60$</span><span style="font-weight:700; white-space:nowrap;">A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b)(i) $c - 40 = 47 \\Rightarrow c = 87$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b)(ii) $74 - d = 22 \\Rightarrow d = 52$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [Total: 5]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
