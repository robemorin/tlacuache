import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.3. Aplicaciones de crecimiento y decrecimiento",
    titulo: "Progresiones aritmética y geométrica en caída y turismo",
    tipo: 1,
    puntos: 15,
    traza: "2016MAYStudiesSL02-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Prachi está de vacaciones en Estados Unidos. Está visitando el Gran Cañón.</p>
      <p>Cuando llega a la parte más alta del cañón deja caer una moneda por un precipicio. La moneda, en su caída, recorre una distancia de $5\\text{ metros}$ en el primer segundo, de $15\\text{ metros}$ en el siguiente segundo, de $25\\text{ metros}$ en el tercer segundo y sigue cayendo de esta manera. Estas distancias que la moneda va recorriendo en cada segundo forman una progresión aritmética.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) (i) <strong>Escriba</strong> la diferencia común, $d$, de esta progresión aritmética.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Escriba</strong> la distancia que recorre la moneda en el cuarto segundo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> la distancia que recorre la moneda en el segundo número $15$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Calcule</strong> la distancia <strong>total</strong> que recorre la moneda en los $15$ primeros segundos de caída. Dé la respuesta en kilómetros.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Prachi deja caer la moneda desde una altura de $1800\\text{ metros}$ sobre el suelo.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Calcule</strong> el tiempo, redondeando al número entero de segundos más próximo, que tardará la moneda en llegar al suelo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Prachi acude a una oficina de turismo cercana. Se inauguró a principios de $2015$ y en el primer año tuvo ya $17\\,000$ visitantes. Se espera que el número de personas que acuden a esta oficina de turismo vaya aumentando un $10\\%$ cada año.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Calcule</strong> cuántas personas se espera que acudan a la oficina de turismo en $2016$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Calcule</strong> el número total de personas que se espera que hayan acudido a la oficina durante los $10$ primeros años tras su inauguración.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
