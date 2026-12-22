import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.7. Modelos cúbicos y de potencia",
    seccion: "2.7.1. Modelos cúbicos y de variación",
    titulo: "Modelo cúbico para ahorros de graduados universitarios",
    tipo: 1,
    puntos: 8,
    traza: "2022MAYAISL01-TZ2-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente gráfica muestra los ahorros promedio, $S$ miles de dólares, de un grupo de graduados universitarios en función de $t$, el número de años después de graduarse de la universidad.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="310" height="165" viewBox="0 0 310 165" xmlns="http://www.w3.org/2000/svg">
          <!-- Ejes -->
          <line x1="25" y1="115" x2="290" y2="115" stroke="#111" stroke-width="1.2"/>
          <polyline points="284,111 290,115 284,119" fill="none" stroke="#111" stroke-width="1.2"/>
          <line x1="45" y1="152" x2="45" y2="15" stroke="#111" stroke-width="1.2"/>
          <polyline points="41,21 45,15 49,21" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Curva cúbica S = 2t^3 - 12t^2 + 18t - 5 -->
          <path d="M 45 140 C 75 95, 115 88, 150 115 C 185 142, 220 148, 240 115 C 258 84, 270 50, 278 20" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Etiquetas -->
          <text x="35" y="20" font-family="Georgia, serif" font-style="italic" font-size="13">S</text>
          <text x="292" y="128" font-family="Georgia, serif" font-style="italic" font-size="13">t</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> una característica de esta gráfica que sugiera que una función cúbica podría ser adecuada para modelar esta situación.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <p>La ecuación del modelo puede expresarse en la forma $S = at^3 + bt^2 + ct + d$, donde $a$, $b$, $c$ y $d$ son constantes reales.</p>
      <p>La gráfica del modelo debe pasar por los siguientes cuatro puntos.</p>
      <table class="ib-table">
        <tr>
          <th>$t$</th>
          <td>$0$</td>
          <td>$1$</td>
          <td>$2$</td>
          <td>$3$</td>
        </tr>
        <tr>
          <th>$S$</th>
          <td>$-5$</td>
          <td>$3$</td>
          <td>$-1$</td>
          <td>$-5$</td>
        </tr>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b)
          <div class="subapartado">(i) <strong>Escriba</strong> el valor de $d$.</div>
          <div class="subapartado">(ii) <strong>Escriba</strong> tres ecuaciones simultáneas para $a$, $b$ y $c$.</div>
          <div class="subapartado">(iii) <strong>A partir de lo anterior, o de cualquier otro modo</strong>, <strong>halle</strong> los valores de $a$, $b$ y $c$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <p>Un valor negativo de $S$ indica que se espera que un graduado esté endeudado.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Utilice el modelo para <strong>determinar</strong> la duración total del tiempo, en años, durante la cual se espera que un graduado esté endeudado después de graduarse de la universidad.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
