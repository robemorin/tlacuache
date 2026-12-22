import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Probabilidad sin reposición y valor esperado en juego",
    tipo: 1,
    puntos: 15,
    traza: "2023MAYAASL02-TZ2-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="aviso-hoja-aparte">No escriba soluciones en esta página.</div>
    <div class="max-mark">[Puntuación máxima: 15]</div>
    </div>

    <p><strong>${i}.</strong> Una bolsa contiene $n$ bolas. Se sabe que diez de las bolas son verdes y el resto de las bolas son rojas. Se extraen bolas de la bolsa, una tras otra, sin reposición.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong>, en función de $n$, la probabilidad de que:
        <div class="subinciso">(i) la primera bola extraída sea verde;</div>
        <div class="subinciso">(ii) las dos primeras bolas sean verdes.</div>
      </div>
      <div class="inciso-puntaje">[3]</div>
    </div>

    <p>Para los siguientes apartados de esta pregunta, sea $n = 25$.</p>

    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Muestre</strong> que la probabilidad de que las dos primeras bolas sean rojas es $0.35$.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(c) <strong>Halle</strong> la probabilidad de que las tres primeras bolas sean todas rojas.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(d) <strong>Halle</strong> la probabilidad de que al menos una de las tres primeras bolas sea verde.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>

    <p>Se juega un juego en el que se extraen <strong>cuatro</strong> bolas, una tras otra, de la bolsa de $25$ bolas, sin reposición. Un jugador gana puntos según en qué extracción aparezca la primera bola verde. Al final de cada partida, las cuatro bolas se devuelven a la bolsa.</p>
    <p>Un jugador obtiene cero puntos si no sale ninguna bola verde, o si la primera bola verde sale en la primera o en la segunda extracción.</p>
    <p>Un jugador obtiene $10$ puntos si la primera bola verde sale en la tercera extracción y obtiene $50$ puntos si la primera bola verde sale en la cuarta extracción.</p>
    <p>Millie juega este juego $k$ veces. Calcula su puntuación sumando los puntos obtenidos en cada partida.</p>

    <div class="inciso">
      <div class="inciso-texto">(e) <strong>Halle</strong> el menor valor de $k$ tal que la puntuación esperada de Millie sea mayor que $100$.</div>
      <div class="inciso-puntaje">[6]</div>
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
