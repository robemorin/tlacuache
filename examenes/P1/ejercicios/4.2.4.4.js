import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.4. Medidas de dispersión (rango, rango intercuartil, desviación estándar)",
    titulo: "Media, varianza y efecto de cambio de escala",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYMSL01-TZ2-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un conjunto de datos tiene $n$ elementos. La suma de los elementos es $800$ y la media es $20$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $n$.</div>
      <div class="apartado-pts">[2]</div>
    </div>

    <p>La desviación típica de este conjunto de datos es $3$. Cada valor del conjunto se multiplica por $10$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">
        (b)
        <div class="subapartado">(i) <strong>Escriba</strong> el valor de la nueva media.</div>
        <div class="subapartado">(ii) <strong>Halle</strong> el valor de la nueva varianza.</div>
      </div>
      <div class="apartado-pts">[4]</div>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="13" color="gray" alto="26"></tlacuache-renglon>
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
