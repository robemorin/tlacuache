import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Regresión lineal y depreciación anual de un auto",
    tipo: 1,
    puntos: 15,
    traza: "2016MAYMSL02-TZ2-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="aviso-no-escribir">No escriba soluciones en esta página.</div>
      <div class="seccion-banner">SECCIÓN B</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> Conteste todas las preguntas en el cuadernillo de respuestas provisto. Por favor, comience cada pregunta en una página nueva.</p>

      <span class="traza-badge">2016MAYMSL02-TZ2-08</span>
      </div>

      <p>El precio de un automóvil usado depende en parte de la distancia que ha recorrido. La siguiente tabla muestra la distancia y el precio de siete automóviles el 1 de enero de 2010.</p>

      <table class="tabla-ib">
        <tr>
          <th>Distancia, $x\\,\\text{km}$</th>
          <td>$11\\,500$</td>
          <td>$7500$</td>
          <td>$13\\,600$</td>
          <td>$10\\,800$</td>
          <td>$9500$</td>
          <td>$12\\,200$</td>
          <td>$10\\,400$</td>
        </tr>
        <tr>
          <th>Precio, $y$ dólares</th>
          <td>$15\\,000$</td>
          <td>$21\\,500$</td>
          <td>$12\\,000$</td>
          <td>$16\\,000$</td>
          <td>$19\\,000$</td>
          <td>$14\\,500$</td>
          <td>$17\\,000$</td>
        </tr>
      </table>

      <p>La relación entre $x$ e $y$ se puede modelizar mediante la ecuación de regresión $y = ax + b$.</p>

      <div class="inciso">
        <div class="inciso-texto">(a) &nbsp;(i) &nbsp;<strong>Halle</strong> el coeficiente de correlación.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subinciso">
        <div class="inciso-texto">(ii) &nbsp;<strong>Escriba</strong> el valor de $a$ y el de $b$.</div>
        <div class="inciso-puntos">[4]</div>
      </div>

      <p>El 1 de enero de 2010, Lina compra un automóvil que ha recorrido $11\\,000\\,\\text{km}$.</p>

      <div class="inciso">
        <div class="inciso-texto">(b) Utilice la ecuación de regresión para <strong>estimar</strong> el precio del automóvil de Lina, dando su respuesta redondeada a los $100$ dólares más próximos.</div>
        <div class="inciso-puntos">[3]</div>
      </div>

      <p>El precio de un automóvil disminuye un $5\\,\\%$ cada año.</p>

      <div class="inciso">
        <div class="inciso-texto">(c) <strong>Calcule</strong> el precio del automóvil de Lina al cabo de $6$ años.</div>
        <div class="inciso-puntos">[4]</div>
      </div>

      <p>Lina venderá su automóvil cuando su precio alcance los $10\\,000$ dólares.</p>

      <div class="inciso">
        <div class="inciso-texto">(d) <strong>Halle</strong> el año en el que Lina vende su automóvil.</div>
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
