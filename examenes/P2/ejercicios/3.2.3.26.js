import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Distancia 3D y regla del coseno en pirámide rectangular",
    tipo: 1,
    puntos: 6,
    traza: "2023NOVAASL02-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="max-mark">[Puntuación máxima: 6]</div>
    </div>

    <p><strong>${i}.</strong> El siguiente diagrama muestra una pirámide con vértice $V$ y base rectangular $OABC$.</p>
    <p>El punto $B$ tiene coordenadas $(8, 6, 0)$, el punto $C$ tiene coordenadas $(8, 0, 0)$ y el punto $V$ tiene coordenadas $(4, 3, 10)$.</p>

    <div class="diagrama-centro">
      <div class="nota-escala">la figura no está dibujada a escala</div>
      <svg width="420" height="205" viewBox="0 0 420 205" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
        <!-- Eje z -->
        <line x1="165" y1="150" x2="165" y2="18" stroke="#111" stroke-width="1.2"/>
        <polyline points="161,25 165,18 169,25" fill="none" stroke="#111" stroke-width="1.2"/>
        <text x="162" y="13" font-style="italic">z</text>

        <!-- Eje y -->
        <line x1="150" y1="127" x2="365" y2="142" stroke="#111" stroke-width="1.2"/>
        <polyline points="358,138 365,142 357,145" fill="none" stroke="#111" stroke-width="1.2"/>
        <text x="372" y="145" font-style="italic">y</text>

        <!-- Eje x -->
        <line x1="175" y1="123" x2="88" y2="158" stroke="#111" stroke-width="1.2"/>
        <polyline points="96,158 88,158 93,152" fill="none" stroke="#111" stroke-width="1.2"/>
        <text x="74" y="164" font-style="italic">x</text>

        <!-- Base rectangular OABC: O=(165,128), C=(105,151), B=(238,160), A=(298,137) -->
        <polygon points="165,128 105,151 238,160 298,137" fill="none" stroke="#111" stroke-width="1.3"/>

        <!-- Aristas desde V=(202, 54) -->
        <line x1="202" y1="54" x2="165" y2="128" stroke="#111" stroke-width="1.2"/>
        <line x1="202" y1="54" x2="105" y2="151" stroke="#111" stroke-width="1.3"/>
        <line x1="202" y1="54" x2="238" y2="160" stroke="#111" stroke-width="1.3"/>
        <line x1="202" y1="54" x2="298" y2="137" stroke="#111" stroke-width="1.3"/>

        <!-- Etiquetas -->
        <text x="200" y="45">V(4, 3, 10)</text>
        <text x="170" y="143">O</text>
        <text x="38" y="148">C(8, 0, 0)</text>
        <text x="238" y="177">B(8, 6, 0)</text>
        <text x="295" y="152">A</text>
      </svg>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; <strong>Halle</strong> $BV$.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; <strong>Halle</strong> la medida del ángulo $B\\hat{V}C$.</div>
      <div class="inciso-puntaje">[4]</div>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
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
