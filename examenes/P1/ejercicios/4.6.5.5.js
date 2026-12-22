import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.5. Prueba t de Student para medias",
    titulo: "Diagrama de caja y prueba t de Student entre dos clases",
    tipo: 1,
    puntos: 8,
    traza: "2023NOVAISL01-TZ1-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La Sra. Whitehouse es profesora de química. Después de calificar sus exámenes finales, crea el siguiente diagrama de caja y bigotes para comparar las calificaciones de sus dos clases.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="440" height="150" viewBox="0 0 440 150" xmlns="http://www.w3.org/2000/svg">
          <!-- Eje de 50 a 100: x = 70 + (val - 50)*6.8 -->
          <!-- Cuadrícula cada 2 unidades (13.6 px) -->
          <g stroke="#cbd5e1" stroke-width="0.7">
            <line x1="70" y1="15" x2="70" y2="115"/><line x1="83.6" y1="15" x2="83.6" y2="115"/><line x1="97.2" y1="15" x2="97.2" y2="115"/><line x1="110.8" y1="15" x2="110.8" y2="115"/><line x1="124.4" y1="15" x2="124.4" y2="115"/>
            <line x1="138" y1="15" x2="138" y2="115"/><line x1="151.6" y1="15" x2="151.6" y2="115"/><line x1="165.2" y1="15" x2="165.2" y2="115"/><line x1="178.8" y1="15" x2="178.8" y2="115"/><line x1="192.4" y1="15" x2="192.4" y2="115"/>
            <line x1="206" y1="15" x2="206" y2="115"/><line x1="219.6" y1="15" x2="219.6" y2="115"/><line x1="233.2" y1="15" x2="233.2" y2="115"/><line x1="246.8" y1="15" x2="246.8" y2="115"/><line x1="260.4" y1="15" x2="260.4" y2="115"/>
            <line x1="274" y1="15" x2="274" y2="115"/><line x1="287.6" y1="15" x2="287.6" y2="115"/><line x1="301.2" y1="15" x2="301.2" y2="115"/><line x1="314.8" y1="15" x2="314.8" y2="115"/><line x1="328.4" y1="15" x2="328.4" y2="115"/>
            <line x1="342" y1="15" x2="342" y2="115"/><line x1="355.6" y1="15" x2="355.6" y2="115"/><line x1="369.2" y1="15" x2="369.2" y2="115"/><line x1="382.8" y1="15" x2="382.8" y2="115"/><line x1="396.4" y1="15" x2="396.4" y2="115"/>
            <line x1="410" y1="15" x2="410" y2="115"/>
          </g>
          <rect x="70" y="15" width="340" height="100" fill="none" stroke="#64748b" stroke-width="1"/>
          <line x1="70" y1="65" x2="410" y2="65" stroke="#94a3b8" stroke-width="0.8"/>

          <!-- Clase A: min=62(151.6), Q1=67(185.6), Med=75(240), Q3=86(314.8), max=92(355.6) -->
          <text x="60" y="44" font-family="Arial, sans-serif" font-size="11" text-anchor="end">Clase A</text>
          <line x1="151.6" y1="31" x2="151.6" y2="49" stroke="black" stroke-width="1.4"/>
          <line x1="151.6" y1="40" x2="185.6" y2="40" stroke="black" stroke-width="1.4"/>
          <rect x="185.6" y="28" width="129.2" height="24" fill="#fff" stroke="black" stroke-width="1.4"/>
          <line x1="240" y1="28" x2="240" y2="52" stroke="black" stroke-width="1.6"/>
          <line x1="314.8" y1="40" x2="355.6" y2="40" stroke="black" stroke-width="1.4"/>
          <line x1="355.6" y1="31" x2="355.6" y2="49" stroke="black" stroke-width="1.4"/>

          <!-- Clase B: min=52(83.6), Q1=72(219.6), Med=80(274), Q3=85(308), max=99(403.2) -->
          <text x="60" y="94" font-family="Arial, sans-serif" font-size="11" text-anchor="end">Clase B</text>
          <line x1="83.6" y1="81" x2="83.6" y2="99" stroke="black" stroke-width="1.4"/>
          <line x1="83.6" y1="90" x2="219.6" y2="90" stroke="black" stroke-width="1.4"/>
          <rect x="219.6" y="78" width="88.4" height="24" fill="#fff" stroke="black" stroke-width="1.4"/>
          <line x1="274" y1="78" x2="274" y2="102" stroke="black" stroke-width="1.6"/>
          <line x1="308" y1="90" x2="403.2" y2="90" stroke="black" stroke-width="1.4"/>
          <line x1="403.2" y1="81" x2="403.2" y2="99" stroke="black" stroke-width="1.4"/>

          <!-- Etiquetas eje X -->
          <text x="70" y="130" font-family="Georgia, serif" font-size="11" text-anchor="middle">50</text>
          <text x="138" y="130" font-family="Georgia, serif" font-size="11" text-anchor="middle">60</text>
          <text x="206" y="130" font-family="Georgia, serif" font-size="11" text-anchor="middle">70</text>
          <text x="274" y="130" font-family="Georgia, serif" font-size="11" text-anchor="middle">80</text>
          <text x="342" y="130" font-family="Georgia, serif" font-size="11" text-anchor="middle">90</text>
          <text x="410" y="130" font-family="Georgia, serif" font-size="11" text-anchor="middle">100</text>
          <text x="240" y="146" font-family="Arial, sans-serif" font-size="11" text-anchor="middle">Calificaciones del examen</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Identifique</strong> cuáles <strong>dos</strong> de las siguientes afirmaciones <strong>deben</strong> ser verdaderas según el diagrama de caja y bigotes. Indique sus elecciones colocando marcas de verificación ($\\checkmark$) en la segunda columna de la siguiente tabla.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <table class="ib-table" style="width:92%;">
        <tr>
          <th style="width:82%;">Afirmación</th>
          <th style="width:18%;">Verdadero ($\\checkmark$)</th>
        </tr>
        <tr>
          <td class="left">Los datos de la Clase A siguen una distribución normal.</td>
          <td></td>
        </tr>
        <tr>
          <td class="left">Un mayor porcentaje de estudiantes en la Clase A obtuvo una calificación menor que $70$ en el examen que en la Clase B.</td>
          <td></td>
        </tr>
        <tr>
          <td class="left">Más estudiantes en la Clase B obtuvieron una calificación mayor que $90$ en el examen que en la Clase A.</td>
          <td></td>
        </tr>
        <tr>
          <td class="left">El rango intercuartil de la Clase B es menor que el rango intercuartil de la Clase A.</td>
          <td></td>
        </tr>
      </table>
      <p>Al final del año, la Sra. Whitehouse encuestó a una muestra aleatoria de estudiantes de cada una de sus dos clases numerosas para determinar cuán satisfechos estaban con su enseñanza. Cada estudiante seleccionó de forma independiente un valor del $1$ al $10$, donde $1$ significa que no estaban nada satisfechos y $10$ significa que estaban muy satisfechos. Los datos recogidos se muestran a continuación.</p>
      <table class="ib-table">
        <tr>
          <th>Clase A</th>
          <td>$7$</td><td>$5$</td><td>$3$</td><td>$4$</td><td>$3$</td><td>$8$</td><td>$6$</td><td>$5$</td>
        </tr>
      </table>
      <table class="ib-table">
        <tr>
          <th>Clase B</th>
          <td>$6$</td><td>$9$</td><td>$8$</td><td>$10$</td><td>$1$</td><td>$9$</td><td>$10$</td><td>$9$</td><td>$8$</td><td>$3$</td>
        </tr>
      </table>
      <p>La Sra. Whitehouse cree que no hubo diferencia en la satisfacción general entre las dos clases. Ella supone que los datos provienen de una población que puede modelizarse mediante una distribución normal y propone realizar una prueba $t$ con un nivel de significación del $5\\%$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> las hipótesis nula y alternativa para su prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor $p$ para su prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Escriba</strong> la conclusión de la prueba. Dé una razón para su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="16" color="gray" alto="28"></tlacuache-renglon>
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
