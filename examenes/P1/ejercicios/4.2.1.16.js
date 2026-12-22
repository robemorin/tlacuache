import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.1. Frecuencias simples y acumuladas",
    titulo: "Tabla y curva de frecuencias acumuladas en carrera atlética",
    tipo: 1,
    puntos: 15,
    traza: "2013MAYMSL01-TZ2-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un club de atletismo organiza una carrera para seleccionar a las niñas que representarán al club en una competencia. En la siguiente tabla se muestran los tiempos que tardaron las niñas del grupo en completar el recorrido de la carrera.</p>
      <table class="ib-table">
        <tr>
          <th>Tiempo $t$ minutos</th>
          <td>$10 \\le t < 12$</td>
          <td>$12 \\le t < 14$</td>
          <td>$14 \\le t < 20$</td>
          <td>$20 \\le t < 26$</td>
          <td>$26 \\le t < 28$</td>
          <td>$28 \\le t < 30$</td>
        </tr>
        <tr>
          <th>Frecuencia</th>
          <td>50</td>
          <td>20</td>
          <td>$p$</td>
          <td>40</td>
          <td>20</td>
          <td>20</td>
        </tr>
        <tr>
          <th>Frecuencia acumulada</th>
          <td>50</td>
          <td>70</td>
          <td>120</td>
          <td>$q$</td>
          <td>180</td>
          <td>200</td>
        </tr>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Halle</strong> el valor de $p$ y el de $q$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; Se elige una niña al azar.
          <div class="subapartado">(i) &nbsp; <strong>Halle</strong> la probabilidad de que el tiempo tardado sea inferior a 14 minutos.</div>
          <div class="subapartado">(ii) &nbsp; <strong>Halle</strong> la probabilidad de que el tiempo tardado sea de al menos 26 minutos.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>Se seleccionan para la competencia a las niñas que hayan tardado menos de $x$ minutos en completar el recorrido de la carrera.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; Sabiendo que un $40\\,\\%$ de las niñas no son seleccionadas,
          <div class="subapartado">(i) &nbsp; <strong>halle</strong> el número de niñas que no son seleccionadas;</div>
          <div class="subapartado">(ii) &nbsp; <strong>halle</strong> $x$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <p>A aquellas niñas que no han sido seleccionadas, pero que tardaron menos de 25 minutos en completar el recorrido de la carrera, se les da una segunda oportunidad de ser seleccionadas. En el siguiente diagrama de frecuencias acumuladas se muestran los tiempos que tardaron estas niñas en la segunda oportunidad.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="420" height="250" viewBox="0 0 420 250" xmlns="http://www.w3.org/2000/svg">
          <!-- Origen en (90, 200). x: 14..30 (8 intervalos de 2 min, cada 2 min = 35 px -> 14 en x=115, 30 en x=395) -->
          <!-- y: 0..30 (30 unidades = 165 px -> 5.5 px/unidad; 10->145, 20->90, 30->35) -->
          <!-- Cuadrícula -->
          <g stroke="#cbd5e1" stroke-width="0.7">
            <line x1="115" y1="35" x2="115" y2="200"/>
            <line x1="150" y1="35" x2="150" y2="200"/>
            <line x1="185" y1="35" x2="185" y2="200"/>
            <line x1="220" y1="35" x2="220" y2="200"/>
            <line x1="255" y1="35" x2="255" y2="200"/>
            <line x1="290" y1="35" x2="290" y2="200"/>
            <line x1="325" y1="35" x2="325" y2="200"/>
            <line x1="360" y1="35" x2="360" y2="200"/>
            <line x1="395" y1="35" x2="395" y2="200"/>
            <line x1="90" y1="172.5" x2="395" y2="172.5"/>
            <line x1="90" y1="145" x2="395" y2="145"/>
            <line x1="90" y1="117.5" x2="395" y2="117.5"/>
            <line x1="90" y1="90" x2="395" y2="90"/>
            <line x1="90" y1="62.5" x2="395" y2="62.5"/>
            <line x1="90" y1="35" x2="395" y2="35"/>
          </g>
          <!-- Ejes con quiebre en x -->
          <polyline points="90,200 98,200 101,195 105,205 108,200 410,200" fill="none" stroke="#111" stroke-width="1.3"/>
          <polyline points="404,196 411,200 404,204" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="90" y1="200" x2="90" y2="22" stroke="#111" stroke-width="1.3"/>
          <polyline points="86,28 90,21 94,28" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Etiquetas -->
          <g font-family="Georgia, serif" font-size="11" fill="#111" text-anchor="middle">
            <text x="115" y="216">14</text>
            <text x="150" y="216">16</text>
            <text x="185" y="216">18</text>
            <text x="220" y="216">20</text>
            <text x="255" y="216">22</text>
            <text x="290" y="216">24</text>
            <text x="325" y="216">26</text>
            <text x="360" y="216">28</text>
            <text x="395" y="216">30</text>
            <text x="255" y="236" font-size="12">Tiempo en minutos</text>
          </g>
          <g font-family="Georgia, serif" font-size="11" fill="#111" text-anchor="end">
            <text x="84" y="204">0</text>
            <text x="84" y="149">10</text>
            <text x="84" y="94">20</text>
            <text x="84" y="39">30</text>
          </g>
          <text x="42" y="112" font-family="Georgia, serif" font-size="11" text-anchor="middle">Frecuencia</text>
          <text x="42" y="126" font-family="Georgia, serif" font-size="11" text-anchor="middle">acumulada</text>
          <!-- Ojiva: (14,0)->(115,200), (16,2)->(150,189), (18,6)->(185,167), (20,20)->(220,90), (22,25)->(255,62.5), (26,28)->(325,46), (30,30)->(395,35) -->
          <path d="M 115,200 Q 135,197 150,189 Q 170,178 185,167 Q 205,135 220,90 Q 235,68 255,62.5 Q 290,52 325,46 L 395,35" fill="none" stroke="#111" stroke-width="1.8"/>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) &nbsp;
          <div class="subapartado">(i) &nbsp; <strong>Escriba</strong> el número de niñas a las que se les dio una segunda oportunidad.</div>
          <div class="subapartado">(ii) &nbsp; <strong>Halle</strong> el porcentaje de niñas (de <strong>todo</strong> el grupo) que fueron seleccionadas.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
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
