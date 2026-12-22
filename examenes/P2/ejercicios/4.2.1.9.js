import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.1. Frecuencias simples y acumuladas",
    titulo: "Frecuencia acumulada, desviación típica y esperanza",
    tipo: 1,
    puntos: 15,
    traza: "2009MAYMSL02-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un pescador captura $200$ peces para vender. Mide las longitudes, $l\\text{ cm}$, de estos peces y los resultados se muestran en la siguiente tabla de frecuencias.</p>

      <table class="ib-table">
        <tr>
          <th>Longitud $l$ (cm)</th>
          <td>$0 \\le l < 10$</td>
          <td>$10 \\le l < 20$</td>
          <td>$20 \\le l < 30$</td>
          <td>$30 \\le l < 40$</td>
          <td>$40 \\le l < 60$</td>
          <td>$60 \\le l < 75$</td>
          <td>$75 \\le l < 100$</td>
        </tr>
        <tr>
          <th>Frecuencia</th>
          <td>$30$</td>
          <td>$40$</td>
          <td>$50$</td>
          <td>$30$</td>
          <td>$33$</td>
          <td>$11$</td>
          <td>$6$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> una estimación de la desviación típica de las longitudes de los peces.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>(b) A continuación se muestra un diagrama de frecuencias acumuladas para las longitudes de los peces.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="460" height="310" x-min="0" x-max="100" y-min="0" y-max="200"
            x-step="10" y-step="20" x-label="Longitud en cm" y-label="Frecuencia acumulada" grid="major">
          <tlacuache-poli_fa x="0,10,20,30,40,60,75,100" y="0,30,70,120,150,183,194,200" color="black" lineWidth="1.8"></tlacuache-poli_fa>
        </tlacuache-ejes>
      </div>

      <p>Utilice el gráfico para responder a lo siguiente.</p>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) <strong>Estime</strong> el rango intercuartil.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) Sabiendo que el $40\\,\\%$ de los peces tienen una longitud mayor que $k\\text{ cm}$, <strong>halle</strong> el valor de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>

      <p>Para vender los peces, el pescador los clasifica en pequeños, medianos o grandes.<br>
      Los peces pequeños tienen una longitud menor que $20\\text{ cm}$.<br>
      Los peces medianos tienen una longitud mayor o igual que $20\\text{ cm}$ pero menor que $60\\text{ cm}$.<br>
      Los peces grandes tienen una longitud mayor o igual que $60\\text{ cm}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> la probabilidad de que un pez sea pequeño.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>El costo de un pez pequeño es $\\$4$, el de un pez mediano $\\$10$ y el de un pez grande $\\$12$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Copie y complete</strong> la siguiente tabla, que muestra la distribución de probabilidad del costo $\\$X$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <table class="ib-table">
        <tr>
          <th>Costo $\\$X$</th>
          <td style="width:80px;">$4$</td>
          <td style="width:80px;">$10$</td>
          <td style="width:80px;">$12$</td>
        </tr>
        <tr>
          <th>$\\text{P}(X = x)$</th>
          <td></td>
          <td>$0.565$</td>
          <td></td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Halle</strong> $\\text{E}(X)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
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
