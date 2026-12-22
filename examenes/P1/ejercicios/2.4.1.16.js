import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.4. Modelos exponenciales",
    seccion: "2.4.1. Funciones de crecimiento y decaimiento exponencial",
    titulo: "Modelo exponencial y lineal: compra de un coche",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYStudiesSL01-TZ0-14"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Jashanti está ahorrando dinero para comprarse un coche. El precio del coche, en dólares estadounidenses (USD), se puede modelizar mediante la siguiente ecuación</p>
      $$P = 8500(0.95)^t.$$
      <p>Los ahorros de Jashanti, en USD, se pueden modelizar mediante la siguiente ecuación</p>
      $$S = 400t + 2000.$$
      <p>En las dos ecuaciones $t$ es el tiempo, en meses, que ha transcurrido desde que Jashanti empezó a ahorrar para comprarse el coche.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la cantidad de dinero que Jashanti ahorra cada mes.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Utilice</strong> la calculadora de pantalla gráfica para hallar cuánto tiempo tardará Jashanti en tener suficiente dinero ahorrado para comprarse el coche.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Jashanti no quiere esperar demasiado y quiere comprarse el coche dos meses después de haber empezado a ahorrar. Decide pedirle a sus padres el dinero que le falta.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Calcule</strong> cuánto dinero le falta a Jashanti.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
