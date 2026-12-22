import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.1. Frecuencias simples y acumuladas",
    titulo: "Frecuencia acumulada, percentil y rango intercuartil",
    tipo: 1,
    puntos: 7,
    traza: "2012MAYMSL01-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Las edades de las personas que asisten a un concierto de música se muestran en la siguiente tabla.</p>
      <table class="ib-table">
        <tr>
          <th>Edad</th>
          <td>$15 \\le x < 19$</td>
          <td>$19 \\le x < 23$</td>
          <td>$23 \\le x < 27$</td>
          <td>$27 \\le x < 31$</td>
          <td>$31 \\le x < 35$</td>
        </tr>
        <tr>
          <th>Frecuencia</th>
          <td>$14$</td>
          <td>$26$</td>
          <td>$52$</td>
          <td>$52$</td>
          <td>$16$</td>
        </tr>
        <tr>
          <th>Frecuencia acumulada</th>
          <td>$14$</td>
          <td>$40$</td>
          <td>$92$</td>
          <td>$p$</td>
          <td>$160$</td>
        </tr>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $p$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>A continuación se muestra el diagrama de frecuencias acumuladas.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="420" height="350" x-min="15" x-max="35" y-min="0" y-max="160"
            x-step="5" y-step="10" x-label="Edad" y-label="Frecuencia acumulada" grid="major">
          <tlacuache-poli_fa x="15,19,23,27,31,35" y="0,14,40,92,144,160" color="black" lineWidth="1.8"></tlacuache-poli_fa>
        </tlacuache-ejes>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) <strong>Utilice</strong> el diagrama para <strong>estimar</strong>:
          <div class="subapartado">(i) el percentil $80$;</div>
          <div class="subapartado">(ii) el rango intercuartil.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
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
