import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.1. Frecuencias simples y acumuladas",
    titulo: "Frecuencia acumulada, cuartiles y valores atípicos",
    tipo: 1,
    puntos: 7,
    traza: "2023MAYAISL01-TZ2-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En un colegio, $200$ estudiantes resolvieron un problema en una competencia de matemáticas. Se registraron sus tiempos para resolver el problema y se elaboró la siguiente gráfica de frecuencias acumuladas.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="460" height="310" x-min="0" x-max="65" y-min="0" y-max="225" x-step="10" y-step="25" x-label="Tiempo (segundos)" y-label="Frecuencia acumulada" grid="both">
          <tlacuache-poli_fa x="10,20,30,32,38,42,46,50,60" y="0,12,40,50,100,150,173,185,200" color="black" lineWidth="1.8"></tlacuache-poli_fa>
        </tlacuache-ejes>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Use</strong> la gráfica para <strong>hallar</strong>:
          <div class="subapartado">(i) la mediana del tiempo;</div>
          <div class="subapartado">(ii) el cuartil inferior;</div>
          <div class="subapartado">(iii) el cuartil superior;</div>
          <div class="subapartado">(iv) el rango intercuartil.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <p>Cedric tardó $14\\text{ segundos}$ en resolver el problema.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Determine</strong> si el tiempo de Cedric es un valor atípico (<em>outlier</em>).</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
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
