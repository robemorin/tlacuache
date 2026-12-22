import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.3. Probabilidad condicionada",
    titulo: "Tabla de contingencia, independencia y binomial",
    tipo: 1,
    puntos: 17,
    traza: "2023MAYAASL02-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="aviso-hoja-aparte">No escriba soluciones en esta página.</div>
    <span class="max-mark">[Puntuación máxima: 17]</span>
    </div>

    <p><strong>${i}.</strong> 
      En una gran ciudad, se encuestó a $160$ personas. De ellas, $60$ eran niños ($C$) y el resto adultos ($A$).
    </p>
    <p>
      A cada persona en la encuesta se le preguntó si prefería el chocolate con leche ($M$) o el chocolate amargo ($D$). Se encontró que $48$ de los niños preferían el chocolate con leche. Esta información se muestra en la siguiente tabla.
    </p>

    <table class="datos">
      <tr>
        <th></th>
        <th>$M$ (chocolate con leche)</th>
        <th>$D$ (chocolate amargo)</th>
        <th>Total</th>
      </tr>
      <tr>
        <th>$C$ (niños)</th>
        <td>$48$</td>
        <td>$p$</td>
        <td>$60$</td>
      </tr>
      <tr>
        <th>$A$ (adultos)</th>
        <td>$x$</td>
        <td>$y$</td>
        <td>$q$</td>
      </tr>
    </table>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong> el valor de</div>
      <div class="inciso-puntaje"></div>
    </div>
    <div class="inciso subinciso">
      <div class="inciso-texto">(i) $p$;</div>
      <div class="inciso-puntaje"></div>
    </div>
    <div class="inciso subinciso">
      <div class="inciso-texto">(ii) $q$.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(b) Se eligen al azar tres personas de entre las encuestadas. <strong>Halle</strong> la probabilidad de que las tres sean adultos.</div>
      <div class="inciso-puntaje">[4]</div>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(c) (i) Dado que $\\text{P}(A \\mid M) = \\dfrac{1}{3}$, <strong>halle</strong> el valor de $x$.</div>
      <div class="inciso-puntaje"></div>
    </div>
    <div class="inciso subinciso">
      <div class="inciso-texto">(ii) Se elige al azar una persona de entre las encuestadas. <strong>Escriba</strong> la probabilidad de que sea un adulto que prefiere el chocolate con leche.</div>
      <div class="inciso-puntaje">[4]</div>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(d) <strong>Determine</strong> si los sucesos $A$ y $M$ son independientes. <strong>Justifique</strong> su respuesta.</div>
      <div class="inciso-puntaje">[3]</div>
    </div>

    <p>Se puede suponer que los resultados de la encuesta son representativos de la población de la ciudad.</p>

    <div class="inciso">
      <div class="inciso-texto">(e) Se eligen al azar diez personas en la ciudad. <strong>Halle</strong> la probabilidad de que al menos cinco de ellas prefieran el chocolate amargo.</div>
      <div class="inciso-puntaje">[4]</div>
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
