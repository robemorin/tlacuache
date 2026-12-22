import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.2. Depreciación anual",
    titulo: "Depreciación anual de dos computadoras portátiles",
    tipo: 1,
    puntos: 5,
    traza: "2021MAYAIHL01-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Roger se compra una computadora portátil nueva que cuesta $495\\text{ \\pounds}$. Al mismo tiempo, le compra a su hija Chloe una computadora portátil de alta gama que cuesta $2200\\text{ \\pounds}$.</p>
      <p>Se prevé que la computadora de Roger se vaya depreciando a un ritmo del $10\\%$ anual, mientras que la computadora de Chloe se irá depreciando a un ritmo del $15\\%$ anual.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Estime</strong> cuál será el valor de la computadora de Roger al cabo de $5$ años.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Las computadoras de Roger y Chloe tendrán el mismo valor $k$ años después de haberlas comprado.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Comente</strong> la validez de la respuesta que dio en el apartado (b).</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="14" color="gray" alto="28"></tlacuache-renglon>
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
