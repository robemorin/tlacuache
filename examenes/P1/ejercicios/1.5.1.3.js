import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.5. Sistemas de ecuaciones",
    seccion: "1.5.1. Resolución de sistemas lineales",
    titulo: "Sistema de ecuaciones lineales y porcentaje de error",
    tipo: 1,
    puntos: 6,
    traza: "2016NOVStudiesSL01-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Los pasajeros de la aerolínea Flyaway Airlines pueden comprar billetes para la clase Business o para la clase Turista. En uno de los vuelos había $154$ pasajeros.</p>
      <p>Sea $x$ el número de pasajeros de este vuelo que van en clase Business e $y$ el número de pasajeros que van en clase Turista.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Utilice</strong> esta información para <strong>escribir</strong> una ecuación que relacione $x$ e $y$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>En este vuelo, el costo del billete para cada pasajero de clase Business fue de $320$ euros y el costo del billete para cada pasajero de clase Turista fue de $85$ euros. La cantidad total que recibió Flyaway Airlines por todos estos billetes fue de $14970$ euros.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Utilice</strong> los datos relativos al costo de los billetes para <strong>escribir</strong> una segunda ecuación que relacione $x$ e $y$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor de $x$ y el valor de $y$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>El director financiero de la aerolínea escribió la cantidad total que recibió la aerolínea por la venta de estos billetes como $14270$ euros.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> el porcentaje de error.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
