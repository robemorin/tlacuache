import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Gráfica con calculadora, cortes y pendiente en un punto",
    tipo: 1,
    puntos: 7,
    traza: "2008MAYMSL02-TZ2-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = 3x - e^{x-2} - 4$, para $-1 \\le x \\le 5$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> los puntos de corte con el eje $x$ del gráfico de $f$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="6" color="gray" alto="26"></tlacuache-renglon>
      </div>
      <div class="apartado" style="margin-top: 14px;">
        <div class="apartado-texto" style="flex:1;">(b) En la cuadrícula siguiente, <strong>dibuje aproximadamente</strong> el gráfico de $f$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="360" height="390" x-min="-3" x-max="7" y-min="-11" y-max="4"
            x-step="1" y-step="1" x-label="x" y-label="y" grid="major">
        </tlacuache-ejes>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
          <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> la pendiente del gráfico de $f$ en $x = 2$.</div>
          <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
        </div>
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
