import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.2. Histogramas y diagramas de caja y bigotes",
    titulo: "Histograma incompleto y frecuencia a partir de la media",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYStudiesSL01-TZ2-12"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El histograma muestra el tiempo, $t$, en minutos, que tardan los clientes de un restaurante en almorzar en un día determinado. Cada cliente tardó menos de $25$ minutos.</p>
      <p>El histograma está incompleto y solo muestra datos para $0 \\le t < 20$.</p>

      <div class="diagrama-centro">
        <tlacuache-ejes width="440" height="300" x-min="0" x-max="25" y-min="0" y-max="10"
          x-step="5" y-step="2" x-label="tiempo (minutos)" y-label="número de clientes" grid="both">
          <tlacuache-histograma inicio="0" paso="5" frecuencias="10, 8, 5, 10" fill="#a3a3a3" stroke="black" lineWidth="1.2"></tlacuache-histograma>
        </tlacuache-ejes>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la marca de clase (valor medio del intervalo) para $10 \\le t < 15$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>El tiempo medio que tardaron <strong>todos</strong> los clientes en almorzar se estimó en $12$ minutos.</p>
      <p>Se encontró que $k$ clientes tardaron entre $20$ y $25$ minutos en almorzar.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) (i) <strong>Escriba</strong> el número total de clientes en función de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Calcule</strong> el valor de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>A partir de lo anterior</strong>, complete el histograma.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="respuesta-label">Trabajo y respuestas:</div>
        <tlacuache-renglon n="18" color="gray" alto="28"></tlacuache-renglon>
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
