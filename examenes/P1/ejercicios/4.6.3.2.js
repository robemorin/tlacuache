import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.3. Prueba Chi-cuadrado de bondad de ajuste",
    titulo: "Prueba Chi-cuadrado de bondad de ajuste (Chocolates)",
    tipo: 1,
    puntos: 6,
    traza: "2023MAYAIHL01-TZ2-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una empresa de chocolates planea producir barras de chocolate con sabores especiales. Encuestan a $246$ personas para determinar si existe alguna preferencia particular por uno de los sabores.</p>
    <p>La siguiente tabla muestra la información recopilada.</p>
    <table class="ib-table">
      <tr>
        <th>Chile picante</th>
        <th>Almendra crujiente</th>
        <th>Chai especiado</th>
        <th>Jengibre y lima</th>
      </tr>
      <tr>
        <td>75</td><td>59</td><td>46</td><td>66</td>
      </tr>
    </table>
    <p>Se realiza una prueba $\\chi^2$ de bondad de ajuste a un nivel de significación del $5\\%$ con los datos.</p>
    <p>El valor crítico para la prueba es $7.82$.</p>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(a) &nbsp;<strong>Indique</strong> las hipótesis nula y alternativa para esta prueba.</div>
      <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(b) &nbsp;<strong>Realice</strong> la prueba y dé su conclusión en contexto.</div>
      <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
    </div>
    <div class="respuesta-box">
      <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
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
