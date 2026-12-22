import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.1. Frecuencias simples y acumuladas",
    titulo: "Frecuencia acumulada, tabla y probabilidad de ingresos",
    tipo: 1,
    puntos: 15,
    traza: "2014NOVMSL02-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente gráfico de frecuencias acumuladas muestra los ingresos mensuales, $I$ dólares, de $2000$ familias.</p>

    <div class="figura">
      <tlacuache-ejes width="460" height="360" x-min="0" x-max="6000" y-min="0" y-max="2000"
          x-step="1000" y-step="250" x-label="Ingresos mensuales (dólares)" y-label="Número de familias" grid="major">
        <tlacuache-poli_fa x="1000,1500,2000,2500,3000,3500,4000,4500,5000" y="0,200,500,1000,1450,1700,1850,1950,2000" color="black" lineWidth="1.8"></tlacuache-poli_fa>
      </tlacuache-ejes>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong> la mediana de los ingresos mensuales.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b)</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(i) <strong>Escriba</strong> el número de familias cuyos ingresos mensuales son de $2000$ dólares o menos.</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) <strong>Halle</strong> el número de familias cuyos ingresos mensuales son de más de $4000$ dólares.</div>
      <div class="inciso-puntos">[4]</div>
    </div>

    <p>Estas $2000$ familias viven en dos tipos distintos de viviendas. La siguiente tabla muestra el número de familias que viven en cada tipo de vivienda y los ingresos mensuales, $I$, de dichas familias.</p>
    <table class="tabla-ib">
      <tr>
        <th></th>
        <th>$1000 &lt; I \\le 2000$</th>
        <th>$2000 &lt; I \\le 4000$</th>
        <th>$4000 &lt; I \\le 5000$</th>
      </tr>
      <tr>
        <th>Piso</th>
        <td>436</td>
        <td>765</td>
        <td>28</td>
      </tr>
      <tr>
        <th>Chalet</th>
        <td>64</td>
        <td>$p$</td>
        <td>122</td>
      </tr>
    </table>

    <div class="inciso">
      <div class="inciso-texto">(c) <strong>Halle</strong> el valor de $p$.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(d) Se escoge una familia al azar.</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(i) <strong>Halle</strong> la probabilidad de que dicha familia viva en un piso.</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) <strong>Halle</strong> la probabilidad de que dicha familia viva en un piso, sabiendo que tiene ingresos mensuales superiores a $4000$ dólares.</div>
      <div class="inciso-puntos">[4]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(e) <strong>Estime</strong> la media de los ingresos mensuales de las familias que viven en un chalet.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) Mediana en frecuencia $1000 \\implies 2500$ dólares</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) (i) $500$ familias</span><span style="font-weight:700; white-space:nowrap;">A1 N1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(ii) $2000 - 1850 = 150$ familias</span><span style="font-weight:700; white-space:nowrap;">(A1)(M1) A1 N2 [4]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) $p = 2000 - (436 + 64 + 765 + 28 + 122) = 585$</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(d) (i) $\\dfrac{436 + 765 + 28}{2000} = \\dfrac{1229}{2000} = 0.6145 \\approx 0.615$</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 N2</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(ii) $\\dfrac{28}{150} = \\dfrac{14}{75} \\approx 0.187$</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 N2 [4]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(e) Puntos medios $1500, 3000, 4500$: $\\dfrac{1500(64) + 3000(585) + 4500(122)}{64 + 585 + 122} = 3112.84 \\implies 3110$ dólares</span><span style="font-weight:700; white-space:nowrap;">(A1)(M1) A1 N2 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
