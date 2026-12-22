import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.4. Modelos exponenciales",
    seccion: "2.4.1. Funciones de crecimiento y decaimiento exponencial",
    titulo: "Regresión lineal y modelo exponencial de poblaciones",
    tipo: 1,
    puntos: 16,
    traza: "2015NOVMSL02-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-tag">2015NOVMSL02-TZ0-09</span>
      </div>

      <p><strong>${i}.</strong> Un grupo ecologista va anotando el número de coyotes y de zorros que hay en una reserva natural al cabo de $t$ años, empezando el 1 de enero de 1995.</p>
      <p>Sea $c$ el número de coyotes que hay en la reserva al cabo de $t$ años. La siguiente tabla muestra el número de coyotes que hay al cabo de $t$ años.</p>

      <table class="datos">
        <tr>
          <th>años transcurridos ($t$)</th>
          <td>$0$</td>
          <td>$2$</td>
          <td>$10$</td>
          <td>$15$</td>
          <td>$19$</td>
        </tr>
        <tr>
          <th>número de coyotes ($c$)</th>
          <td>$115$</td>
          <td>$197$</td>
          <td>$265$</td>
          <td>$320$</td>
          <td>$406$</td>
        </tr>
      </table>

      <p>La relación entre estas variables se puede modelizar mediante la ecuación de regresión $c = at + b$.</p>

      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Halle</strong> el valor de $a$ y el de $b$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Utilice</strong> la ecuación de regresión para <strong>estimar</strong> el número de coyotes que había en la reserva cuando $t = 7$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>

      <p>Sea $f$ el número de zorros que hay en la reserva al cabo de $t$ años. Este número de zorros se puede modelizar mediante la ecuación $f = \\dfrac{2000}{1 + 99\\text{e}^{-kt}}$, donde $k$ es una constante.</p>

      <div class="inciso">
        <div class="inciso-texto">(c) <strong>Halle</strong> el número de zorros que había en la reserva el 1 de enero de 1995.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(d) Cinco años después, en la reserva había $64$ zorros. <strong>Halle</strong> $k$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(e) ¿Durante qué año el número de coyotes fue el mismo que el número de zorros?</div>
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
