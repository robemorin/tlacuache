import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Distribuciones discretas, binomial y condicionada",
    tipo: 1,
    puntos: 15,
    traza: "2016MAYMSL02-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="aviso-no-escribir">No escriba soluciones en esta página.</div>
      <div class="seccion-banner">SECCIÓN B</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> Conteste todas las preguntas en el cuadernillo de respuestas provisto. Por favor, comience cada pregunta en una página nueva.</p>

      <span class="traza-badge">2016MAYMSL02-TZ1-08</span>
      </div>

      <p>Una fábrica tiene dos máquinas, $\\text{A}$ y $\\text{B}$. El número de averías de cada máquina es independiente de un día para otro.</p>
      <p>Sea $A$ el número de averías de la máquina $\\text{A}$ en un día cualquiera. La distribución de probabilidad de $A$ se puede modelizar mediante la siguiente tabla.</p>

      <table class="tabla-ib">
        <tr>
          <th>$a$</th>
          <td>$0$</td>
          <td>$1$</td>
          <td>$2$</td>
          <td>$3$</td>
        </tr>
        <tr>
          <th>$\\text{P}(A = a)$</th>
          <td>$0.55$</td>
          <td>$0.3$</td>
          <td>$0.1$</td>
          <td>$k$</td>
        </tr>
      </table>

      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Halle</strong> $k$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>

      <div class="inciso">
        <div class="inciso-texto">(b) &nbsp;(i) &nbsp;Se elige un día al azar. <strong>Escriba</strong> la probabilidad de que la máquina $\\text{A}$ no tenga ninguna avería.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subinciso">
        <div class="inciso-texto">(ii) &nbsp;Se eligen cinco días al azar. <strong>Halle</strong> la probabilidad de que la máquina $\\text{A}$ no tenga ninguna avería en exactamente cuatro de esos días.</div>
        <div class="inciso-puntos">[3]</div>
      </div>

      <p>Sea $B$ el número de averías de la máquina $\\text{B}$ en un día cualquiera. La distribución de probabilidad de $B$ se puede modelizar mediante la siguiente tabla.</p>

      <table class="tabla-ib">
        <tr>
          <th>$b$</th>
          <td>$0$</td>
          <td>$1$</td>
          <td>$2$</td>
          <td>$3$</td>
        </tr>
        <tr>
          <th>$\\text{P}(B = b)$</th>
          <td>$0.7$</td>
          <td>$0.2$</td>
          <td>$0.08$</td>
          <td>$0.02$</td>
        </tr>
      </table>

      <div class="inciso">
        <div class="inciso-texto">(c) <strong>Halle</strong> $\\text{E}(B)$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>

      <p>El martes, la fábrica utiliza tanto la máquina $\\text{A}$ como la máquina $\\text{B}$. Las variables $A$ y $B$ son independientes.</p>

      <div class="inciso">
        <div class="inciso-texto">(d) &nbsp;(i) &nbsp;<strong>Halle</strong> la probabilidad de que haya exactamente dos averías el martes.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subinciso">
        <div class="inciso-texto">(ii) &nbsp;Sabiendo que hay exactamente dos averías el martes, <strong>halle</strong> la probabilidad de que ambas averías sean de la máquina $\\text{A}$.</div>
        <div class="inciso-puntos">[8]</div>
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
