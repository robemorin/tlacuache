import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.1. Interés compuesto",
    titulo: "Progresión geométrica e interés compuesto mensual y trimestral",
    tipo: 1,
    puntos: 15,
    traza: "2023NOVAASL02-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="max-mark">[Puntuación máxima: 15]</div>
    </div>

    <p><strong>${i}.</strong> <strong>Dé sus respuestas a los apartados (a)(ii), (c)(i) y (d) redondeadas a dos cifras decimales.</strong></p>

    <p>Daniela y Sorin han recibido dinero recientemente. Daniela ganó un premio en efectivo y Sorin recibió una herencia.</p>
    <p>Daniela tenía dos opciones para elegir cómo recibir su premio. En ambas opciones recibe un pago el primer día de cada mes durante tres años.</p>

    <div class="opcion-bloque"><strong>Opción A:</strong> Cada pago es de $\\$4200$.</div>
    <div class="opcion-bloque"><strong>Opción B:</strong> El primer pago es de $\\$1500$. En cada mes siguiente, el pago es un $4\\%$ mayor que el del mes anterior.</div>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; <strong>Halle</strong> la cantidad total que recibiría Daniela si elige:</div>
      <div class="inciso-puntaje"></div>
    </div>
    <div class="inciso subinciso">
      <div class="inciso-texto">(i) &nbsp; la Opción A;</div>
      <div class="inciso-puntaje"></div>
    </div>
    <div class="inciso subinciso">
      <div class="inciso-texto">(ii) &nbsp; la Opción B.</div>
      <div class="inciso-puntaje">[5]</div>
    </div>

    <p>Sorin recibió una herencia de $\\$160\\,000$. Invirtió su herencia en una cuenta que paga un tipo de interés anual nominal del $5\\%$ compuesto mensualmente. El interés se añade el último día de cada mes.</p>

    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; <strong>Escriba</strong> una expresión para el valor de la inversión de Sorin al cabo de $n$ años.</div>
      <div class="inciso-puntaje">[1]</div>
    </div>

    <p>Daniela eligió la Opción B y recibió su primer pago el 1 de enero de 2023. Sorin invirtió su herencia ese mismo día.</p>

    <div class="inciso">
      <div class="inciso-texto">(c) &nbsp; (i) &nbsp; <strong>Halle</strong> el valor <strong>total</strong> del premio de Daniela y la inversión de Sorin el último día del sexto mes.</div>
      <div class="inciso-puntaje"></div>
    </div>
    <div class="inciso subinciso">
      <div class="inciso-texto">(ii) &nbsp; <strong>Halle</strong> el número mínimo de meses completos necesarios para que el valor total del premio de Daniela y la inversión de Sorin sea de al menos $\\$257\\,000$.</div>
      <div class="inciso-puntaje">[6]</div>
    </div>

    <p>Al final de los tres años, Daniela invirtió $\\$30\\,000$ durante seis años más en una segunda cuenta que paga un tipo de interés nominal del $r\\%$ anual compuesto trimestralmente.</p>

    <div class="inciso">
      <div class="inciso-texto">(d) &nbsp; <strong>Halle</strong> el valor de $r$ si esta inversión crece hasta $\\$41\\,000$ al cabo de seis años.</div>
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
