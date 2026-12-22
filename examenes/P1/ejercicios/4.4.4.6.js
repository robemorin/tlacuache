import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de Venn y sucesos mutuamente excluyentes",
    tipo: 1,
    puntos: 6,
    traza: "2024MAYAISL01-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un profesor encuesta a sus alumnos para averiguar si han comido en la cafetería tailandesa y en la cafetería india locales. Los resultados de la encuesta se muestran en el siguiente diagrama de Venn.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-venn ancho="360" n="2" conjuntos="'Cafetería tailandesa','Cafetería india'" s1="10" s2="13" s3="8" s4="2"></tlacuache-venn>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> el número de alumnos encuestados.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> el número de alumnos que no han comido en la cafetería india.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <p>Se elige un alumno al azar entre los encuestados.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la probabilidad de que este alumno haya comido tanto en la cafetería tailandesa como en la cafetería india.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <p>Sea $T$ el suceso: un alumno ha comido en la cafetería tailandesa.<br>
      Sea $I$ el suceso: un alumno ha comido en la cafetería india.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> $\\text{P}(T \\cup I)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Indique</strong> si los sucesos $T$ e $I$ son mutuamente excluyentes. <strong>Justifique</strong> su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="16" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $10 + 13 + 8 + 2 = 33$</span><span style="font-weight:700; white-space:nowrap;">A1 [1]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $10 + 2 = 12$</span><span style="font-weight:700; white-space:nowrap;">A1 [1]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) $\\dfrac{13}{33} \\quad (0.394, \\; 0.393939\\dots)$</span><span style="font-weight:700; white-space:nowrap;">A1 [1]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(d) $\\dfrac{10 + 13 + 8}{33} = \\dfrac{31}{33} \\quad (0.939, \\; 0.939393\\dots)$</span><span style="font-weight:700; white-space:nowrap;">A1 [1]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(e) No son mutuamente excluyentes, ya que $\\text{P}(T \\cap I) = \\dfrac{13}{33} \\ne 0$ (o hay $13$ alumnos que han comido en ambas cafeterías).</span><span style="font-weight:700; white-space:nowrap;">A1 R1 [2]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
