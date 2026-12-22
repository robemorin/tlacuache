import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal, desviación típica y Bayes con peces",
    tipo: 1,
    puntos: 16,
    traza: "2014NOVMSL02-TZ0-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Los pesos de los peces que hay en un lago siguen una distribución normal de media $760\\text{ g}$ y desviación típica $\\sigma$. Se sabe que el $78.87\\%$ de los peces pesan entre $705\\text{ g}$ y $815\\text{ g}$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a)</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(i) <strong>Escriba</strong> la probabilidad de que un pez pese más de $760\\text{ g}$.</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) <strong>Halle</strong> la probabilidad de que un pez pese menos de $815\\text{ g}$.</div>
      <div class="inciso-puntos">[4]</div>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(b)</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(i) <strong>Escriba</strong> la variable tipificada para $815\\text{ g}$.</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) <strong>A partir de lo anterior o de cualquier otro modo, halle</strong> $\\sigma$.</div>
      <div class="inciso-puntos">[4]</div>
    </div>

    <p>Se celebra en el lago un concurso de pesca. Los peces pequeños, denominados «pezqueñines», se devuelven al lago. El peso máximo de un pezqueñín se encuentra $1.5$ desviaciones típicas por debajo de la media.</p>

    <div class="inciso">
      <div class="inciso-texto">(c) <strong>Halle</strong> el peso máximo de un pezqueñín.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(d) Se pesca un pez al azar. <strong>Halle</strong> la probabilidad de que sea un pezqueñín.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(e) El $25\\%$ de los peces que hay en el lago son salmones. El $10\\%$ de los salmones son pezqueñines. Sabiendo que un pez que se ha pescado al azar es un pezqueñín, <strong>halle</strong> la probabilidad de que sea un salmón.</div>
      <div class="inciso-puntos">[4]</div>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) (i) $\\text{P}(X &gt; 760) = 0.5$</span><span style="font-weight:700; white-space:nowrap;">A1 N1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(ii) Por simetría: $0.5 + \\dfrac{0.7887}{2} = 0.89435 \\approx 0.894$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1) A1 N2 [4]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) (i) $z = 1.25$</span><span style="font-weight:700; white-space:nowrap;">A1 N1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(ii) $1.25 = \\dfrac{815 - 760}{\\sigma} \\implies \\sigma = 44.0\\text{ g}$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1) A1 N2 [4]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) $760 - 1.5(44.0) = 694\\text{ g}$</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(d) $\\text{P}(X &lt; 694) = \\text{P}(Z &lt; -1.5) = 0.0668$</span><span style="font-weight:700; white-space:nowrap;">A2 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(e) $\\text{P}(\\text{Salmón} \\mid \\text{Pezqueñín}) = \\dfrac{0.25 \\times 0.10}{0.0668056} = 0.374$</span><span style="font-weight:700; white-space:nowrap;">(M1)(M1)(A1) A1 N2 [4]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
