import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Atípicos en diagrama de caja y rectas de regresión",
    tipo: 1,
    puntos: 7,
    traza: "2022MAYAASL01-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 7]</span>
      </div>

      <p><strong>${i}.</strong> Se realiza una encuesta en una piscina a un adulto de cada familia. Se registra la edad del adulto, $a$ años, y la de su hijo mayor, $c$ años.</p>
      <p>Las edades del hijo mayor se resumen en el siguiente diagrama de caja y bigotes.</p>

      <div class="figura-box">
        <div class="figura-nota">el diagrama no está a escala</div>
        <tlacuache-cuartil q="[2,6,7,10,18]" lim="0,20,2" d="2" dd="1" dim="160,440" xlabel="Edades del hijo mayor (años)"></tlacuache-cuartil>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> <strong>Halle</strong> el mayor valor de $c$ que no se consideraría un dato atípico.</div>
        <span class="puntos">[3]</span>
      </div>

      <p>La recta de regresión de $a$ sobre $c$ es $a = \\dfrac{7}{4}c + 20$. La recta de regresión de $c$ sobre $a$ es $c = \\dfrac{1}{2}a - 9$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span></div>
      </div>
      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(i)</span> Uno de los adultos encuestados tiene $42$ años. <strong>Estime</strong> la edad de su hijo mayor.</div>
      </div>
      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(ii)</span> <strong>Halle</strong> la edad media de todos los adultos encuestados.</div>
        <span class="puntos">[4]</span>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="26"></tlacuache-renglon>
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
