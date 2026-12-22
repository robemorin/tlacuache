import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal, binomial y probabilidad condicionada",
    tipo: 1,
    puntos: 16,
    traza: "2023NOVAASL02-TZ1-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="max-mark">[Puntuación máxima: 16]</div>
    </div>

    <p><strong>${i}.</strong> Un agricultor cultiva un campo de plantas de arroz. La altura, $H\\text{ cm}$, de cada planta se puede modelizar mediante una distribución normal de media $\\mu$ y desviación típica $\\sigma$.</p>
    <p>Se sabe que $\\mathrm{P}(H &lt; 82.4) = 0.213$ y $\\mathrm{P}(H &gt; 87.3) = 0.409$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; <strong>Halle</strong> la probabilidad de que la altura de una planta elegida al azar esté comprendida entre $82.4\\text{ cm}$ y $87.3\\text{ cm}$.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; <strong>Halle</strong> el valor de $\\mu$ y el valor de $\\sigma$.</div>
      <div class="inciso-puntaje">[5]</div>
    </div>

    <p>El agricultor mide $100$ plantas elegidas al azar. Cualquier planta con una altura superior a $87.3\\text{ cm}$ se considera lista para la cosecha. Las alturas de las plantas son independientes entre sí.</p>

    <div class="inciso">
      <div class="inciso-texto">(c) &nbsp; (i) &nbsp; <strong>Halle</strong> la probabilidad de que exactamente $32$ plantas estén listas para la cosecha.</div>
      <div class="inciso-puntaje"></div>
    </div>
    <div class="inciso subinciso">
      <div class="inciso-texto">(ii) &nbsp; Sabiendo que menos de $44$ plantas están listas para la cosecha, <strong>halle</strong> la probabilidad de que exactamente $32$ plantas estén listas para la cosecha.</div>
      <div class="inciso-puntaje">[6]</div>
    </div>

    <p>En otro campo, el agricultor cultiva la misma variedad de arroz, pero utiliza un fertilizante diferente. Las alturas de estas plantas, $F\\text{ cm}$, siguen una distribución normal de media $92.8$ y desviación típica $d$. El agricultor halla que el rango intercuartil es de $4.52\\text{ cm}$.</p>

    <div class="inciso">
      <div class="inciso-texto">(d) &nbsp; <strong>Halle</strong> el valor de $d$.</div>
      <div class="inciso-puntaje">[3]</div>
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
