import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.1. Frecuencias simples y acumuladas",
    titulo: "Frecuencia acumulada, media estimada y variable aleatoria",
    tipo: 1,
    puntos: 14,
    traza: "2006NOVMSL02-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="parte-header">Parte A &nbsp; [Puntuación máxima: 14]</div>
      <p><strong>${i}.</strong> La siguiente gráfica muestra la curva de frecuencia acumulada para el tiempo, $t$ minutos, que pasaron $150$ personas en una tienda en un día determinado.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="460" height="320" x-min="0" x-max="12" y-min="0" y-max="150"
            x-step="1" y-step="10" x-label="tiempo (t)" y-label="frecuencia acumulada" grid="major">
          <tlacuache-poli_fa x="0,2,4,5,6,6.25,7,8,10,12" y="0,10,33,50,70,75,90,108,135,150" color="black" lineWidth="1.8"></tlacuache-poli_fa>
        </tlacuache-ejes>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; (i) &nbsp; ¿Cuántas personas pasaron menos de $5$ minutos en la tienda?</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp; <strong>Halle</strong> el número de personas que pasaron entre $5$ y $7$ minutos en la tienda.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(iii) &nbsp; <strong>Halle</strong> la mediana del tiempo que pasaron en la tienda.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; Sabiendo que el $40\\%$ de las personas pasaron más de $k$ minutos, <strong>halle</strong> el valor de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; (i) &nbsp; En su hoja de respuestas, <strong>copie y complete</strong> la siguiente tabla de frecuencias.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>

      <table class="ib-table">
        <tr>
          <th>$t$ (minutos)</th>
          <td>$0 \\le t &lt; 2$</td>
          <td>$2 \\le t &lt; 4$</td>
          <td>$4 \\le t &lt; 6$</td>
          <td>$6 \\le t &lt; 8$</td>
          <td>$8 \\le t &lt; 10$</td>
          <td>$10 \\le t &lt; 12$</td>
        </tr>
        <tr>
          <th>Frecuencia</th>
          <td>$10$</td>
          <td>$23$</td>
          <td></td>
          <td></td>
          <td></td>
          <td>$15$</td>
        </tr>
      </table>

      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp; <strong>A partir de lo anterior, calcule</strong> una estimación de la media del tiempo que pasaron en la tienda.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>

      <div class="parte-header">Parte B &nbsp; [Puntuación máxima: 10]</div>
      <p>Se lanzan dos dados equilibrados de <strong>cuatro caras</strong>, uno rojo y uno verde. En cada dado, las caras están numeradas $1, 2, 3, 4$. La puntuación de cada dado es el número que queda en la cara inferior.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Escriba</strong><br>
          <span style="margin-left:18px;">(i) &nbsp; el espacio muestral;</span><br>
          <span style="margin-left:18px;">(ii) &nbsp; la probabilidad de obtener dos puntuaciones de $4$.</span>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>Sea $X$ el número de $4$ que quedan en la cara inferior.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Copie y complete</strong> la siguiente distribución de probabilidad para $X$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <table class="ib-table">
        <tr>
          <th>$x$</th>
          <td style="width:60px;">$0$</td>
          <td style="width:60px;">$1$</td>
          <td style="width:60px;">$2$</td>
        </tr>
        <tr>
          <th>$\\mathrm{P}(X = x)$</th>
          <td style="height:30px;"></td>
          <td></td>
          <td></td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; <strong>Halle</strong> $\\mathrm{E}(X)$.</div>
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
