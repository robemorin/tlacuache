import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.3. Área de coronas circulares",
    titulo: "Área de corona circular parcial y perímetro de arcos",
    tipo: 1,
    puntos: 7,
    traza: "2023NOVAASL02-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="max-mark">[Puntuación máxima: 7]</div>
    </div>

    <p><strong>${i}.</strong> Una empresa está diseñando un nuevo logotipo con forma de letra «C».</p>
    <p>La letra «C» está formada entre dos círculos con centro $O$. El punto $A$ se encuentra sobre la circunferencia del círculo interior de radio $r\\text{ cm}$, donde $r &lt; 10$. El punto $B$ se encuentra sobre la circunferencia del círculo exterior de radio $10\\text{ cm}$.</p>
    <p>El ángulo cóncavo $A\\hat{O}B$ mide $4.8$ radianes. La letra «C» se muestra como la región sombreada en el siguiente diagrama.</p>

    <div class="diagrama-centro">
      <div class="nota-escala">la figura no está dibujada a escala</div>
      <svg width="260" height="220" viewBox="0 0 260 220" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
        <!-- Centro O=(125, 110), R=85, r=42. Ángulo 4.8 rad = 275.02° => abertura de 84.98°, simétrica en ±42.5° -->
        <!-- Puntos para ±42.5° (cos=0.737, sin=0.676):
             Outer top: (125 + 62.7, 110 - 57.4) = (187.7, 52.6)
             Outer bot: (125 + 62.7, 110 + 57.4) = (187.7, 167.4)
             Inner top (A): (125 + 31.0, 110 - 28.4) = (156.0, 81.6)
             Inner bot: (125 + 31.0, 110 + 28.4) = (156.0, 138.4) -->
        <!-- Región sombreada C -->
        <path d="M 187.7,52.6 A 85,85 0 1,0 187.7,167.4 L 156.0,138.4 A 42,42 0 1,1 156.0,81.6 Z"
              fill="#b3b3b3" stroke="#111" stroke-width="1.3"/>
        <!-- Arcos discontinuos para completar los círculos -->
        <path d="M 187.7,52.6 A 85,85 0 0,1 187.7,167.4" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="5,4"/>
        <path d="M 156.0,81.6 A 42,42 0 0,1 156.0,138.4" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="5,4"/>
        <!-- Radios discontinuos hacia O -->
        <line x1="125" y1="110" x2="156.0" y2="81.6" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
        <line x1="125" y1="110" x2="156.0" y2="138.4" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
        <!-- Arco del ángulo reflejo 4.8 rad (radio 18) -->
        <!-- 18*cos(42.5)=13.3, 18*sin(42.5)=12.2 -->
        <path d="M 138.3,97.8 A 18,18 0 1,0 138.3,122.2" fill="none" stroke="#111" stroke-width="1.1"/>
        <!-- Etiquetas -->
        <text x="131" y="114">O</text>
        <text x="88" y="114">4.8</text>
        <text x="155" y="96">A</text>
        <text x="192" y="175">B</text>
      </svg>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; <strong>Muestre que</strong> el área de la «C» viene dada por $240 - 2.4r^2$.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>

    <p>El área de la «C» es $176\\text{ cm}^2$.</p>

    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; (i) &nbsp; <strong>Halle</strong> el valor de $r$.</div>
      <div class="inciso-puntaje"></div>
    </div>
    <div class="inciso subinciso">
      <div class="inciso-texto">(ii) &nbsp; <strong>Halle</strong> el perímetro de la «C».</div>
      <div class="inciso-puntaje">[5]</div>
    </div>

    <div class="respuesta-box respuesta-pagina-aparte">
      <tlacuache-renglon n="14" color="gray" alto="28"></tlacuache-renglon>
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
