import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.1. Frecuencias simples y acumuladas",
    titulo: "Frecuencia acumulada, normal y binomial con pesos",
    tipo: 1,
    puntos: 16,
    traza: "2014MAYMSL02-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Los pesos en gramos de 80 ratas se muestran en el siguiente gráfico de frecuencias acumuladas.</p>

    <div class="figura">
      <tlacuache-ejes width="460" height="360" x-min="0" x-max="120" y-min="0" y-max="80"
          x-step="20" y-step="10" x-label="Pesos (gramos)" y-label="Frecuencia acumulada" grid="major">
        <tlacuache-poli_fa x="0,20,30,40,50,60,70,80,90,100,110,120" y="0,5,10,20,40,55,65,71,75,77.5,79,80" color="black" lineWidth="1.8"></tlacuache-poli_fa>
      </tlacuache-ejes>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(a)</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(i) <strong>Escriba</strong> la mediana de los pesos de las ratas.</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) <strong>Halle</strong> el porcentaje de ratas que pesan 70 gramos o menos.</div>
      <div class="inciso-puntos">[4]</div>
    </div>

    <p>Los mismos datos se presentan en la siguiente tabla.</p>
    <table class="tabla-ib">
      <tr>
        <th>Pesos $w$ (gramos)</th>
        <td>$0 \\le w \\le 30$</td>
        <td>$30 &lt; w \\le 60$</td>
        <td>$60 &lt; w \\le 90$</td>
        <td>$90 &lt; w \\le 120$</td>
      </tr>
      <tr>
        <th>Frecuencia</th>
        <td>$p$</td>
        <td>45</td>
        <td>$q$</td>
        <td>5</td>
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

    <div class="inciso">
      <div class="inciso-texto">(c) <strong>Utilice</strong> los valores de la tabla para <strong>estimar</strong> la media y la desviación típica de los pesos.</div>
      <div class="inciso-puntos">[3]</div>
    </div>

    <p>Suponga que los pesos de estas ratas siguen una distribución normal con la media y la desviación típica estimadas en el apartado (c).</p>

    <div class="inciso">
      <div class="inciso-texto">(d) <strong>Halle</strong> el porcentaje de ratas que pesan 70 gramos o menos.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(e) Se elige al azar una muestra de cinco ratas. <strong>Halle</strong> la probabilidad de que como máximo tres ratas pesen 70 gramos o menos.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) (i) $50\\text{ g}$</span><span style="font-weight:700; white-space:nowrap;">A1 N1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(ii) 65 ratas pesan 70 g o menos</span><span style="font-weight:700; white-space:nowrap;">(A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Intento de hallar porcentaje: $\\frac{65}{80} \\times 100$</span><span style="font-weight:700; white-space:nowrap;">(M1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$81.25\\%$ (exacto) o $81.3\\%$</span><span style="font-weight:700; white-space:nowrap;">A1 N3 [4]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) (i) $p = 10$</span><span style="font-weight:700; white-space:nowrap;">A2 N2</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(ii) Restar para hallar $q$: $75 - 45 - 10$ (o $80 - 10 - 45 - 5$)</span><span style="font-weight:700; white-space:nowrap;">(M1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$q = 20$</span><span style="font-weight:700; white-space:nowrap;">A1 N2 [4]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Evidencia de puntos medios de intervalo: $15, 45, 75, 105$</span><span style="font-weight:700; white-space:nowrap;">(M1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$\\bar{x} = 52.5$ (exacto), $\\sigma = 22.5$ (exacto)</span><span style="font-weight:700; white-space:nowrap;">A1A1 N3 [3]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(d) $P(W \\le 70) = 0.781650\\dots \\implies 78.2\\%$</span><span style="font-weight:700; white-space:nowrap;">A2 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(e) Reconocer distribución binomial: $X \\sim \\text{B}(5, 0.78165\\dots)$</span><span style="font-weight:700; white-space:nowrap;">(M1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Enfoque válido: $P(X \\le 3)$</span><span style="font-weight:700; white-space:nowrap;">(M1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$0.30067\\dots \\implies 0.301$</span><span style="font-weight:700; white-space:nowrap;">A1 N2 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
