import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.2. Histogramas y diagramas de caja y bigotes",
    titulo: "Moda, mediana y rango intercuartil en un histograma",
    tipo: 1,
    puntos: 6,
    traza: "2018NOVStudiesSL01-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente histograma muestra las longitudes de $25$ barras de metal, cada una de las cuales se ha medido redondeando al número de $\\text{cm}$ más próximo.</p>

      <div class="diagrama-centro">
        <tlacuache-ejes width="420" height="250" x-min="0" x-max="7" y-min="0" y-max="9" x-step="1" y-step="2" x-label="longitud de la barra de metal (cm)" y-label="frecuencia" grid="major">
          <tlacuache-histograma inicio="0.5" paso="1" frecuencias="2, 4, 8, 6, 3, 2" fill="#b0b0b0" stroke="black" lineWidth="1.2"></tlacuache-histograma>
        </tlacuache-ejes>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la moda de las longitudes de las barras.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la mediana de las longitudes de las barras.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>El tercer cuartil es $4\\text{ cm}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Calcule</strong>
          <div class="subapartado">(i) el primer cuartil;</div>
          <div class="subapartado">(ii) el rango intercuartil.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuesta:</div>
        <tlacuache-renglon n="8" color="gray" alto="26"></tlacuache-renglon>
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
