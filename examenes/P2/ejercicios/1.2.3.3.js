import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.3. Aplicaciones de crecimiento y decrecimiento",
    titulo: "Progresiones aritmética y geométrica en gasto de alimento",
    tipo: 1,
    puntos: 13,
    traza: "2022MAYAISL02-TZ2-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Scott compra alimento para su perro en bolsas grandes y le da la misma cantidad de alimento cada día. La cantidad de alimento para perro que queda en la bolsa al final de cada día puede modelarse mediante una progresión aritmética.
      </p>
      <p>
        Un día determinado, Scott abrió una bolsa nueva de alimento para perro y alimentó a su perro. Al final del tercer día quedaban $115.5$ tazas de alimento en la bolsa y al final del octavo día quedaban $108$ tazas de alimento en la bolsa.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el número de tazas de alimento para perro</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) que le da al perro por día;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) que quedan en la bolsa al final del primer día.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el número de días que Scott puede alimentar a su perro con una bolsa de alimento.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>
        En $2021$, Scott gastó $\\$625$ en alimento para perro. Scott espera que la cantidad que gasta en alimento para perro aumente a una tasa anual del $6.4\\%$.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Determine</strong> la cantidad que Scott espera gastar en alimento para perro en $2025$. Redondee su respuesta al dólar más cercano.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) (i) <strong>Calcule</strong> el valor de $\\displaystyle\\sum_{n=1}^{10} \\left(625 \\times 1.064^{(n-1)}\\right)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Describa</strong> lo que representa el valor del apartado (d)(i) en este contexto.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Comente</strong> sobre la idoneidad de modelar esta situación mediante una progresión geométrica.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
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
