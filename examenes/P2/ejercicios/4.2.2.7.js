import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.2. Histogramas y diagramas de caja y bigotes",
    titulo: "Diagrama de caja y bigotes: mediana y rango intercuartil",
    tipo: 1,
    puntos: 7,
    traza: "2024MAYAASL02-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="max-mark">[Puntuación máxima: 7]</div>
    </div>

    <p><strong>${i}.</strong> Janie afirma que los conejos en Australia tienen orejas más largas que los conejos en España. Para comprobar su afirmación, se recogió una muestra aleatoria de conejos en cada país. Se midió la longitud de una oreja de cada conejo y se registró el valor redondeado al milímetro (mm) más cercano.</p>
    <p>En la muestra australiana, la mediana registrada fue de $80\\text{ mm}$ y el rango intercuartil fue de $11\\text{ mm}$.</p>
    <p>Los valores registrados para la muestra española se muestran en el siguiente diagrama de caja y bigotes.</p>

    <div class="diagrama-centro">
      <tlacuache-cuartil q="[46,68,75,84,89]" lim="44,92,4" d="4" dd="2" dim="175,520" xlabel="Longitud de la oreja en mm"></tlacuache-cuartil>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; <strong>Complete</strong> la siguiente tabla para los valores registrados de las longitudes de las orejas de los conejos en cada muestra.</div>
      <div class="inciso-puntaje">[3]</div>
    </div>

    <table class="datos">
      <tr>
        <th></th>
        <th>Australia</th>
        <th>España</th>
      </tr>
      <tr>
        <th style="text-align:left;">Mediana (mm)</th>
        <td>$80$</td>
        <td style="min-width:90px;">&nbsp;</td>
      </tr>
      <tr>
        <th style="text-align:left;">Rango intercuartil (mm)</th>
        <td>$11$</td>
        <td>&nbsp;</td>
      </tr>
    </table>

    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; <strong>Justificando</strong> sus respuestas, <strong>compare</strong> las distribuciones de las longitudes de las orejas de los conejos en Australia y en España utilizando:</div>
      <div class="inciso-puntaje"></div>
    </div>
    <div class="inciso subinciso">
      <div class="inciso-texto">(i) &nbsp; la mediana;</div>
      <div class="inciso-puntaje"></div>
    </div>
    <div class="inciso subinciso">
      <div class="inciso-texto">(ii) &nbsp; el rango intercuartil.</div>
      <div class="inciso-puntaje">[4]</div>
    </div>

    <div class="respuesta-box respuesta-pagina-aparte">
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
