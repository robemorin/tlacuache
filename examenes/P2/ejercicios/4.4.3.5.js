import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.3. Probabilidad condicionada",
    titulo: "Sucesos combinados, independencia y prob. condicionada",
    tipo: 1,
    puntos: 15,
    traza: "2012NOVMSL02-TZ0-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En un colegio grande, los alumnos deben estudiar al menos un idioma, español o francés. Se sabe que el $75\\,\\%$ de los alumnos estudia español y el $40\\,\\%$ estudia francés.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el porcentaje de alumnos que estudia <strong>ambos</strong> idiomas, español y francés.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el porcentaje de alumnos que estudia español, pero no francés.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>En este colegio, el $52\\,\\%$ de los alumnos son chicas, y el $85\\,\\%$ de las chicas estudia español.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Se elige un alumno al azar. Sea $G$ el suceso «el alumno es una chica», y sea $S$ el suceso «el alumno estudia español».
          <div class="subapartado">(i) <strong>Halle</strong> $\\text{P}(G \\cap S)$.</div>
          <div class="subapartado">(ii) <strong>Muestre que</strong> $G$ y $S$ <strong>no</strong> son independientes.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) Se elige un chico al azar. <strong>Halle</strong> la probabilidad de que estudie español.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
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
