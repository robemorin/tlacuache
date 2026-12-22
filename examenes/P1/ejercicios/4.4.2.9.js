import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.2. Probabilidad de sucesos combinados y mutuamente excluyentes",
    titulo: "Sucesos de fútbol y rugby, probabilidad e independencia",
    tipo: 1,
    puntos: 12,
    traza: "2009NOVMSL01-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En una clase de $100$ chicos, hay $55$ chicos que practican fútbol y $75$ chicos que practican rugby. Todos los chicos tienen que practicar al menos uno de los dos deportes (fútbol o rugby).</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a)
          <div class="subapartado">(i) <strong>Halle</strong> el número de chicos que practican ambos deportes.</div>
          <div class="subapartado">(ii) <strong>Escriba</strong> el número de chicos que practican solamente rugby.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) Se elige un chico al azar.
          <div class="subapartado">(i) <strong>Halle</strong> la probabilidad de que este chico practique solamente un deporte.</div>
          <div class="subapartado">(ii) Sabiendo que el chico elegido practica solamente un deporte, <strong>halle</strong> la probabilidad de que practique rugby.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <p>Sea $A$ el suceso de que un chico practique fútbol y sea $B$ el suceso de que un chico practique rugby.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Explique</strong> por qué $A$ y $B$ <strong>no</strong> son mutuamente excluyentes.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Compruebe</strong> que $A$ y $B$ <strong>no</strong> son independientes.</div>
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
