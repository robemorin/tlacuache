import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.5. Valores atípicos",
    titulo: "Diagrama de caja: rango intercuartil y atípicos",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYMSL01-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama de caja y bigotes muestra el número de mensajes de texto enviados por los alumnos de un colegio en un día determinado.</p>

    <div class="figura-box">
      <tlacuache-cuartil q="[0,4,9,11,39]" lim="0,40,5" d="5" dd="1" dim="160,440" xlabel="Número de mensajes de texto"></tlacuache-cuartil>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el valor del rango intercuartil.</div>
      <div class="apartado-pts">[2]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(b) Un alumno envió $k$ mensajes de texto, donde $k > 11$. Sabiendo que $k$ es un valor atípico (<em>outlier</em>), <strong>halle</strong> el menor valor posible de $k$.</div>
      <div class="apartado-pts">[4]</div>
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
