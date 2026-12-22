import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal inversa y binomial en bolsas de arroz",
    tipo: 1,
    puntos: 8,
    traza: "2023MAYAASL02-TZ2-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="max-mark">[Puntuación máxima: 8]</div>
    </div>

    <p><strong>${i}.</strong> Los pesos, $W$ gramos, de las bolsas de arroz empaquetadas en una fábrica pueden modelizarse mediante una distribución normal de media $204$ gramos y desviación típica $5$ gramos.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) Se selecciona una bolsa de arroz al azar.<br><strong>Halle</strong> la probabilidad de que pese más de $210$ gramos.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>

    <p>Según este modelo, el $80\\%$ de las bolsas de arroz pesan entre $w$ gramos y $210$ gramos.</p>

    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Halle</strong> la probabilidad de que una bolsa de arroz seleccionada al azar pese menos de $w$ gramos.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(c) <strong>Halle</strong> el valor de $w$.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(d) Se seleccionan diez bolsas de arroz al azar.<br><strong>Halle</strong> la probabilidad de que exactamente una de las bolsas pese menos de $w$ gramos.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="12" color="gray" alto="26"></tlacuache-renglon>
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
