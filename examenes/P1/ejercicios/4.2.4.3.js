import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.4. Medidas de dispersión (rango, rango intercuartil, desviación estándar)",
    titulo: "Media y varianza tras transformación lineal de datos",
    tipo: 1,
    puntos: 5,
    traza: "2016MAYMSL01-TZ2-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-tag">2016MAYMSL01-TZ2-02</span>
      </div>

      <p><strong>${i}.</strong> Hay $10$ datos en un conjunto de datos. La suma de los datos es $60$.</p>

      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Halle</strong> la media.</div>
        <div class="inciso-puntos">[2]</div>
      </div>

      <p>La varianza de este conjunto de datos es $3$. Cada valor del conjunto se multiplica por $4$.</p>

      <div class="inciso">
        <div class="inciso-texto">(b) (i) <strong>Escriba</strong> el valor de la nueva media.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subinciso">
        <div class="inciso-texto">(ii) <strong>Halle</strong> el valor de la nueva varianza.</div>
        <div class="inciso-puntos">[3]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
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
