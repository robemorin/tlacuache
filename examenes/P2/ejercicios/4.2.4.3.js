import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.4. Medidas de dispersión (rango, rango intercuartil, desviación estándar)",
    titulo: "Tabla de frecuencias: moda, rango, media y varianza",
    tipo: 1,
    puntos: 7,
    traza: "2017MAYMSL02-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">SECCIÓN A</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas. Las respuestas deben escribirse dentro de las casillas provistas. Se puede continuar trabajando debajo de la línea, si es necesario.</p>

      </div>
      <p>Considere la siguiente tabla de frecuencias.</p>
      <table class="ib-table">
        <thead>
          <tr>
            <th>$x$</th>
            <th>Frecuencia</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>$2$</td><td>$8$</td></tr>
          <tr><td>$4$</td><td>$15$</td></tr>
          <tr><td>$7$</td><td>$21$</td></tr>
          <tr><td>$10$</td><td>$28$</td></tr>
          <tr><td>$11$</td><td>$3$</td></tr>
        </tbody>
      </table>
      <div class="inciso">
        <div class="inciso-texto">(a) &nbsp;(i) &nbsp;<strong>Escriba</strong> la moda.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subincisos">
        <div class="inciso-texto">(ii) &nbsp;<strong>Halle</strong> el valor del rango.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) &nbsp;(i) &nbsp;<strong>Halle</strong> la media.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subincisos">
        <div class="inciso-texto">(ii) &nbsp;<strong>Halle</strong> la varianza.</div>
        <div class="inciso-puntos">[4]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="26"></tlacuache-renglon>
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
