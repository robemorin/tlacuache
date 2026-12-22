import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.2. Distribución Binomial",
    titulo: "Variable aleatoria discreta, binomial y eventos combinados",
    tipo: 1,
    puntos: 15,
    traza: "2017MAYMSL02-TZ2-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> La siguiente tabla muestra una distribución de probabilidad para la variable aleatoria $X$, donde $\\text{E}(X) = 1.2$.</p>
      <table class="ib-table">
        <tbody>
          <tr>
            <th>$x$</th>
            <td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td>
          </tr>
          <tr>
            <th>$P(X = x)$</th>
            <td>$p$</td><td>$\\dfrac{1}{2}$</td><td>$\\dfrac{3}{10}$</td><td>$q$</td>
          </tr>
        </tbody>
      </table>
      <div class="inciso">
        <div class="inciso-texto">(a) &nbsp;(i) &nbsp;<strong>Halle</strong> $q$.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subincisos">
        <div class="inciso-texto">(ii) &nbsp;<strong>Halle</strong> $p$.</div>
        <div class="inciso-puntos">[4]</div>
      </div>
      <p>
        Una bolsa contiene canicas blancas y azules, con al menos tres de cada color. Se extraen tres canicas de la bolsa, sin reposición. El número de canicas azules extraídas está dado por la variable aleatoria $X$.
      </p>
      <div class="inciso">
        <div class="inciso-texto">(b) &nbsp;(i) &nbsp;<strong>Escriba</strong> la probabilidad de extraer tres canicas azules.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subincisos">
        <div class="inciso-texto">(ii) &nbsp;<strong>Explique</strong> por qué la probabilidad de extraer tres canicas blancas es $\\dfrac{1}{6}$.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subincisos">
        <div class="inciso-texto">(iii) &nbsp;La bolsa contiene un total de diez canicas de las cuales $w$ son blancas. <strong>Halle</strong> $w$.</div>
        <div class="inciso-puntos">[5]</div>
      </div>
      <p>Se juega un juego en el que se extraen tres canicas de la bolsa de diez canicas, sin reposición. Un jugador gana un premio si extrae tres canicas blancas.</p>
      <div class="inciso">
        <div class="inciso-texto">(c) &nbsp;Jill juega el juego nueve veces. <strong>Halle</strong> la probabilidad de que gane exactamente dos premios.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(d) &nbsp;Grant juega el juego hasta ganar dos premios. <strong>Halle</strong> la probabilidad de que gane su segundo premio en su octavo intento.</div>
        <div class="inciso-puntos">[4]</div>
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
