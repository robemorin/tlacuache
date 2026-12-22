import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.1. Frecuencias simples y acumuladas",
    titulo: "Frecuencias acumuladas y porcentaje de error en hojas",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYStudiesSL01-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Para un estudio, una investigadora recogió 200 hojas de roble. Después de medir la longitud de cada hoja, en $\\text{cm}$, elaboró el siguiente gráfico de frecuencias acumuladas.</p>

      <div class="diagrama-centro">
        <tlacuache-ejes width="420" height="320" x-min="5" x-max="12" y-min="0" y-max="200"
            x-step="1" y-step="20" x-label="longitud de la hoja (cm)" y-label="frecuencia acumulada" grid="major">
          <tlacuache-poli_fa x="5,6,7,8,9,10,10.5,11,12" y="0,8,20,40,100,160,180,192,200" color="black" lineWidth="2"></tlacuache-poli_fa>
        </tlacuache-ejes>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la mediana de las longitudes de estas hojas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> el número de hojas cuya longitud es menor o igual que $8\\text{ cm}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>La investigadora ha observado que el $10\\%$ de las hojas tienen una longitud mayor que $k\\text{ cm}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) (i) <strong>Utilice</strong> el gráfico para hallar el valor de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) Antes de medir las hojas, la investigadora estimó que el valor de $k$ era aproximadamente igual a $9.5\\text{ cm}$. <strong>Halle</strong> el porcentaje de error de esta estimación.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="respuesta-label">Operaciones y respuestas:</div>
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
