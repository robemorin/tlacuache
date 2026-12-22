import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.1. Frecuencias simples y acumuladas",
    titulo: "Frecuencias acumuladas, mediana y tabla de frecuencias",
    tipo: 1,
    puntos: 6,
    traza: "2015MAYMSL01-TZ2-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama de frecuencias acumuladas muestra las longitudes de $160$ peces, en $\\text{cm}$.</p>

    <div class="figura">
      <tlacuache-ejes width="440" height="360" x-min="0" x-max="6" y-min="0" y-max="160"
          x-step="1" y-step="20" x-label="Longitud (cm)" y-label="Frecuencia acumulada" grid="major">
        <tlacuache-poli_fa x="0,1,2,2.5,3,3.5,4,4.5,5,6" y="0,12,30,46,80,115,130,140,147,160" color="black" lineWidth="1.8"></tlacuache-poli_fa>
      </tlacuache-ejes>
    </div>

    <div class="respuesta-pagina-aparte">
      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Halle</strong> la longitud mediana.</div>
        <div class="inciso-puntos">[2]</div>
      </div>

      <p>La siguiente tabla de frecuencias también muestra las longitudes de los $160$ peces.</p>
      <table class="tabla-ib">
        <tr>
          <th>Longitud $x\\text{ cm}$</th>
          <td>$0 \\le x \\le 2$</td>
          <td>$2 &lt; x \\le 3$</td>
          <td>$3 &lt; x \\le 4.5$</td>
          <td>$4.5 &lt; x \\le 6$</td>
        </tr>
        <tr>
          <th>Frecuencia</th>
          <td>$p$</td>
          <td>$50$</td>
          <td>$q$</td>
          <td>$20$</td>
        </tr>
      </table>

      <div class="inciso">
        <div class="inciso-texto">(b)</div>
      </div>
      <div class="subinciso">
        <div class="inciso-texto">(i) <strong>Escriba</strong> el valor de $p$.</div>
      </div>
      <div class="subinciso">
        <div class="inciso-texto">(ii) <strong>Halle</strong> el valor de $q$.</div>
        <div class="inciso-puntos">[4]</div>
      </div>

      <div class="respuesta-espacio">
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
      </div>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) Frecuencia acumulada $= 80 \\implies \\text{mediana} = 3\\text{ cm}$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) (i) $p = 30$</span><span style="font-weight:700; white-space:nowrap;">A1 N1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(ii) $q = 160 - 20 - 50 - 30 = 60$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1) A1 N2 [4]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
