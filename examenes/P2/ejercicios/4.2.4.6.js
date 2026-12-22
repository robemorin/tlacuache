import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.4. Medidas de dispersión (rango, rango intercuartil, desviación estándar)",
    titulo: "Tabla de frecuencias acumuladas: media y varianza",
    tipo: 1,
    puntos: 6,
    traza: "2013MAYMSL02-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere la siguiente tabla de frecuencias acumuladas.</p>
      <table class="ib-table">
        <thead>
          <tr>
            <th>$x$</th>
            <th>Frecuencia</th>
            <th>Frecuencia acumulada</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>$5$</td><td>$2$</td><td>$2$</td></tr>
          <tr><td>$15$</td><td>$10$</td><td>$12$</td></tr>
          <tr><td>$25$</td><td>$14$</td><td>$26$</td></tr>
          <tr><td>$35$</td><td>$p$</td><td>$35$</td></tr>
          <tr><td>$45$</td><td>$6$</td><td>$41$</td></tr>
        </tbody>
      </table>
      <div class="parte">
        <div class="parte-texto">(a) <strong>Halle</strong> el valor de $p$.</div>
        <div class="parte-puntos">[2]</div>
      </div>
      <div class="parte">
        <div class="parte-texto">(b) <strong>Halle</strong>
          <div class="subparte">(i) la media;</div>
          <div class="subparte">(ii) la varianza.</div>
        </div>
        <div class="parte-puntos">[4]</div>
      </div>
      <div class="espacio-respuesta">
        <tlacuache-renglon n="11" color="#cbd5e1"></tlacuache-renglon>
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
