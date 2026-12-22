import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal: probabilidad y cálculo de cota",
    tipo: 1,
    puntos: 7,
    traza: "2013NOVMSL02-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El tiempo que tarda un alumno en terminar una tarea dada sigue una distribución normal, de media $20$ minutos y desviación típica $1.25$ minutos.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Se elige un alumno al azar. <strong>Halle</strong> la probabilidad de que el alumno termine la tarea en menos de $21.8$ minutos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) La probabilidad de que un alumno tarde entre $k$ minutos y $21.8$ minutos es igual a $0.3$. <strong>Halle</strong> el valor de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="12" style="width:100%;"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $z = \\dfrac{21.8 - 20}{1.25} = 1.44 \\implies \\text{P}(T &lt; 21.8) = 0.925$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $\\text{P}(T &lt; 21.8) - \\text{P}(T &lt; k) = 0.3 \\implies \\text{P}(T &lt; k) = 0.625 \\implies z = 0.3186 \\implies \\dfrac{k - 20}{1.25} = 0.3186 \\implies k = 20.4$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 (A1) (M1) A1 [5]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
