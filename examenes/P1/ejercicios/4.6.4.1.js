import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.4. Prueba Chi-cuadrado de independencia",
    titulo: "Probabilidad condicionada y prueba Chi-cuadrado en comidas",
    tipo: 1,
    puntos: 6,
    traza: "2023MAYAISL01-TZ2-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una empresa propietaria de muchos restaurantes desea determinar si existen diferencias en la calidad de la comida preparada para tres comidas diferentes: desayuno, almuerzo y cena.</p>
      <p>Su equipo de control de calidad selecciona al azar $500$ platillos para inspeccionar. La calidad de esta comida se clasifica como perfecta, satisfactoria o deficiente. Los datos se resumen en la siguiente tabla.</p>
      <table class="ib-table">
        <tr>
          <th colspan="2" rowspan="2" style="background:#fff; border:none;"></th>
          <th colspan="3">Calidad</th>
          <th rowspan="2">Total</th>
        </tr>
        <tr>
          <th>Perfecta</th>
          <th>Satisfactoria</th>
          <th>Deficiente</th>
        </tr>
        <tr>
          <th rowspan="3">Comida</th>
          <th>Desayuno</th>
          <td>$101$</td>
          <td>$124$</td>
          <td>$7$</td>
          <td><strong>$232$</strong></td>
        </tr>
        <tr>
          <th>Almuerzo</th>
          <td>$68$</td>
          <td>$81$</td>
          <td>$5$</td>
          <td><strong>$154$</strong></td>
        </tr>
        <tr>
          <th>Cena</th>
          <td>$35$</td>
          <td>$69$</td>
          <td>$10$</td>
          <td><strong>$114$</strong></td>
        </tr>
        <tr>
          <th colspan="2">Total</th>
          <td><strong>$204$</strong></td>
          <td><strong>$274$</strong></td>
          <td><strong>$22$</strong></td>
          <td><strong>$500$</strong></td>
        </tr>
      </table>
      <p>Se elige al azar un platillo de estos $500$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la probabilidad de que su calidad no sea perfecta, dado que es del desayuno.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Se realiza una prueba $\\chi^2$ al nivel de significación del $5\\%$ para determinar si existe evidencia significativa de una diferencia en la calidad de la comida preparada para las tres comidas. El valor crítico para esta prueba es $9.488$.</p>
      <p>Las hipótesis para esta prueba son:<br>
        $H_0$: La calidad de la comida y el tipo de comida son independientes.<br>
        $H_1$: La calidad de la comida y el tipo de comida no son independientes.
      </p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el estadístico $\\chi^2$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Indique</strong>, con justificación, la conclusión para esta prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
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
