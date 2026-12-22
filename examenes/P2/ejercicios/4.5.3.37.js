import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal y probabilidad condicionada (azúcar)",
    tipo: 1,
    puntos: 6,
    traza: "2021MAYAASL02-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 6]</span>
    </div>

    <p><strong>${i}.</strong> 
      Una empresa produce bolsas de azúcar cuyas masas, en gramos, se pueden modelizar mediante una distribución normal de media $1000$ y desviación típica $3.5$. Una bolsa de azúcar se rechaza para su venta si su masa es menor que $995$ gramos.
    </p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> <strong>Halle</strong> la probabilidad de que una bolsa elegida al azar sea rechazada.</div>
      <span class="puntos">[2]</span>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> <strong>Estime</strong> el número de bolsas que serán rechazadas de una muestra aleatoria de $100$ bolsas.</div>
      <span class="puntos">[1]</span>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span> Sabiendo que una bolsa no es rechazada, <strong>halle</strong> la probabilidad de que tenga una masa mayor que $1005$ gramos.</div>
      <span class="puntos">[3]</span>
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
