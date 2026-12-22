import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Intersección, máximo y gráfica de función con calculadora",
    tipo: 1,
    puntos: 7,
    traza: "2017NOVMSL02-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = \\dfrac{6x^2 - 4}{\\mathrm{e}^x}$, para $0 \\le x \\le 7$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el punto de corte del gráfico de $f$ con el eje $x$.</div>
      <div class="apartado-pts">[2]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(b) El gráfico de $f$ tiene un máximo en el punto $\\text{A}$. <strong>Escriba</strong> las coordenadas de $\\text{A}$.</div>
      <div class="apartado-pts">[2]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(c) En la siguiente cuadrícula, <strong>dibuje aproximadamente</strong> el gráfico de $f$.</div>
      <div class="apartado-pts">[3]</div>
    </div>

    <div class="figura-box">
      <tlacuache-ejes width="440" height="320" x-min="-1" x-max="9" y-min="-5" y-max="5"
          x-step="1" y-step="1" x-label="x" y-label="y" grid="major">
      </tlacuache-ejes>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="7" color="gray" alto="26"></tlacuache-renglon>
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
