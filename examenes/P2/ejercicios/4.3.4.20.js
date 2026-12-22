import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Regresión lineal y correlación entre cintura e IMC",
    tipo: 1,
    puntos: 6,
    traza: "2019MAYMSL02-TZ2-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 6]</span>
      </div>

      <p><strong>${i}.</strong> Un grupo de $7$ hombres adultos quiso investigar si existía una relación entre su Índice de Masa Corporal (IMC) y la medida de su cintura. Se registraron sus medidas de cintura, en centímetros, y se calculó su IMC. La siguiente tabla muestra los resultados.</p>

      <table class="datos">
        <tr>
          <th>Cintura ($x\\text{ cm}$)</th>
          <td>58</td>
          <td>63</td>
          <td>75</td>
          <td>82</td>
          <td>93</td>
          <td>98</td>
          <td>105</td>
        </tr>
        <tr>
          <th>IMC ($y$)</th>
          <td>19</td>
          <td>20</td>
          <td>22</td>
          <td>23</td>
          <td>25</td>
          <td>24</td>
          <td>26</td>
        </tr>
      </table>

      <p>La relación entre $x$ e $y$ se puede modelar mediante la ecuación de regresión $y = ax + b$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span> <span class="apartado-label">(i)</span> <strong>Escriba</strong> el valor de $a$ y el de $b$.</div>
        <span class="puntos"></span>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(ii)</span> <strong>Halle</strong> el coeficiente de correlación.</div>
        <span class="puntos">[4]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span> <strong>Utilice</strong> la ecuación de regresión para <strong>estimar</strong> el IMC de un hombre adulto cuya medida de cintura es $95\\text{ cm}$.</div>
        <span class="puntos">[2]</span>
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
