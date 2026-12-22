import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.3. Área de coronas circulares",
    titulo: "Área de corona circular parcial y perímetro de arcos",
    tipo: 1,
    puntos: 7,
    traza: "2023NOVAASL02-TZ2-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="max-mark">[Puntuación máxima: 7]</div>
    </div>

    <p><strong>${i}.</strong> Una empresa está diseñando un nuevo logotipo con forma de letra «C».</p>
    <p>La letra «C» está formada entre dos círculos con centro $O$. El punto $A$ se encuentra sobre la circunferencia del círculo interior de radio $r\\text{ cm}$, donde $r &lt; 10$. El punto $B$ se encuentra sobre la circunferencia del círculo exterior de radio $10\\text{ cm}$.</p>
    <p>El ángulo cóncavo $A\\hat{O}B$ mide $5.2$ radianes. La letra «C» se muestra como la región sombreada en el siguiente diagrama.</p>

    <div class="diagrama-centro">
      <div class="nota-escala">la figura no está dibujada a escala</div>
      <svg width="260" height="220" viewBox="0 0 260 220" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
        <!-- Centro O=(125, 110), R=85, r=60. Ángulo 5.2 rad = 297.9° => abertura de 62.1°, simétrica en ±31° -->
        <!-- cos(31°)=0.857, sin(31°)=0.515:
             Outer top: (125 + 72.9, 110 - 43.8) = (197.9, 66.2)
             Outer bot: (125 + 72.9, 110 + 43.8) = (197.9, 153.8)
             Inner top (A): (125 + 51.4, 110 - 30.9) = (176.4, 79.1)
             Inner bot: (125 + 51.4, 110 + 30.9) = (176.4, 140.9) -->
        <path d="M 197.9,66.2 A 85,85 0 1,0 197.9,153.8 L 176.4,140.9 A 60,60 0 1,1 176.4,79.1 Z"
              fill="#b3b3b3" stroke="#111" stroke-width="1.3"/>
        <path d="M 197.9,66.2 A 85,85 0 0,1 197.9,153.8" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="5,4"/>
        <path d="M 176.4,79.1 A 60,60 0 0,1 176.4,140.9" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="5,4"/>
        <line x1="125" y1="110" x2="176.4" y2="79.1" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
        <line x1="125" y1="110" x2="176.4" y2="140.9" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
        <!-- Arco ángulo 5.2 rad (radio 18): 18*0.857=15.4, 18*0.515=9.3 -->
        <path d="M 140.4,100.7 A 18,18 0 1,0 140.4,119.3" fill="none" stroke="#111" stroke-width="1.1"/>
        <text x="131" y="114">O</text>
        <text x="86" y="114">5.2</text>
        <text x="167" y="95">A</text>
        <text x="202" y="160">B</text>
      </svg>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; <strong>Muestre que</strong> el área de la «C» viene dada por $260 - 2.6r^2$.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>

    <p>El área de la «C» es $64\\text{ cm}^2$.</p>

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
