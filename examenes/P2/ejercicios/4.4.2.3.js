import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.2. Probabilidad de sucesos combinados y mutuamente excluyentes",
    titulo: "Sucesos combinados, probabilidad condicionada e independencia",
    tipo: 1,
    puntos: 8,
    traza: "2021MAYAASL02-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 8]</span>
    </div>

    <p><strong>${i}.</strong> 
      En un colegio, el $70\\%$ de los alumnos practican algún deporte y el $20\\%$ de los alumnos van a teatro. El $18\\%$ de los alumnos no realizan ninguna de las dos actividades.
    </p>
    <p>Se elige un alumno al azar.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> <strong>Halle</strong> la probabilidad de que el alumno practique algún deporte y vaya a teatro.</div>
      <span class="puntos">[2]</span>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> <strong>Halle</strong> la probabilidad de que el alumno vaya a teatro pero no practique ningún deporte.</div>
      <span class="puntos">[2]</span>
    </div>

    <p>En ese mismo colegio, el $48\\%$ de los alumnos son chicas y el $25\\%$ de las chicas van a teatro.</p>
    <p>Se elige un alumno al azar. Sea $G$ el suceso "el alumno es una chica" y sea $T$ el suceso "el alumno va a teatro".</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span> <strong>Halle</strong> $\\text{P}(G \\cap T)$.</div>
      <span class="puntos">[2]</span>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(d)</span> <strong>Determine</strong> si los sucesos $G$ y $T$ son independientes. <strong>Justifique</strong> su respuesta.</div>
      <span class="puntos">[2]</span>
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
