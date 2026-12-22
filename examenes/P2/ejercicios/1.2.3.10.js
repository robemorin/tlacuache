import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.3. Aplicaciones de crecimiento y decrecimiento",
    titulo: "Tipo de cambio, depreciación geométrica y seguro aritmético",
    tipo: 1,
    puntos: 14,
    traza: "2019MAYStudiesSL02-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        John compra una bicicleta nueva por $880$ dólares estadounidenses ($\\text{USD}$) y la paga con una tarjeta de crédito canadiense. La compañía de la tarjeta de crédito le cobra a John una comisión por transacción del $4.2\\%$ para convertir esta compra a dólares canadienses ($\\text{CAD}$).
      </p>
      <p>El tipo de cambio es $1\\text{ USD} = 1.25\\text{ CAD}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Calcule</strong>, en $\\text{CAD}$, la cantidad total que John paga por la bicicleta.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>
        John asegura su bicicleta con una compañía estadounidense. La compañía de seguros elabora la siguiente tabla con el valor de la bicicleta durante cada año.
      </p>
      <table class="ib-table">
        <tr>
          <th>Año</th>
          <th>Valor de la bicicleta ($\\text{USD}$)</th>
        </tr>
        <tr>
          <td>$1.^{\\text{er}}$</td>
          <td>$880$</td>
        </tr>
        <tr>
          <td>$2.^{\\circ}$</td>
          <td>$704$</td>
        </tr>
        <tr>
          <td>$3.^{\\text{er}}$</td>
          <td>$563.20$</td>
        </tr>
        <tr>
          <td>$\\dots$</td>
          <td>$\\dots$</td>
        </tr>
      </table>
      <p>Los valores de la bicicleta forman una progresión geométrica.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) <strong>Halle</strong> el valor de la bicicleta durante el $5.^{\\circ}$ año. <strong>Dé su respuesta con dos cifras decimales.</strong>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) <strong>Calcule</strong>, en años, cuándo el valor de la bicicleta será menor que $50\\text{ USD}$.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>
        Durante el $1.^{\\text{er}}$ año, John paga $120\\text{ USD}$ para asegurar su bicicleta. Cada año, la cantidad que paga por asegurar su bicicleta se reduce en $3.50\\text{ USD}$.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d) <strong>Halle</strong> la cantidad total que John ha pagado para asegurar su bicicleta durante los primeros $5$ años.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>John compró la bicicleta en $2008$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (e) <strong>Justifique</strong> por qué John no debería asegurar su bicicleta en $2019$.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
