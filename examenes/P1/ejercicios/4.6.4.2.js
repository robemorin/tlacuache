import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.4. Prueba Chi-cuadrado de independencia",
    titulo: "Prueba Chi-cuadrado de independencia (viajes y lluvia)",
    tipo: 1,
    puntos: 6,
    traza: "2020NOVStudiesSL01-TZ0-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En $90$ viajes que hizo a la oficina, Isaac fue anotando si ese día llovía o no. También anotó el tiempo que había tardado en llegar a la oficina y clasificó cada viaje como corto, mediano o largo.</p>
      <p>De esos $90$ viajes a la oficina, hubo $3$ viajes cortos en días que llovía, $22$ viajes medianos en días que llovía y $15$ viajes largos en días que llovía. También hubo $14$ viajes cortos en días que no llovía.</p>
      <p>Isaac realizó con estos datos una prueba $\\chi^2$ a un nivel de significación del $5\\%$, con la que analizó los tipos de viaje y el tiempo que había hecho.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la hipótesis nula, $H_0$, para esta prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el número esperado de viajes cortos en días que llovía.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>Para esta prueba, el valor del parámetro $p$ es $0.0206$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Indique</strong> la conclusión que se puede extraer de la prueba que ha hecho Isaac. <strong>Justifique</strong> su razonamiento.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="8" color="gray" alto="28"></tlacuache-renglon>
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
