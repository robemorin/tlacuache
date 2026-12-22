import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal, condicional y binomial en yogures",
    tipo: 1,
    puntos: 16,
    traza: "2015MAYMSL02-TZ1-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una empresa fabrica envases de yogur. El volumen de yogur en los envases sigue una distribución normal con media de $260\\text{ ml}$ y desviación típica de $6\\text{ ml}$.</p>
    <p>Un envase que contiene menos de $250\\text{ ml}$ de yogur está <strong>insuficientemente lleno</strong>.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; Se elige un envase al azar. <strong>Halle</strong> la probabilidad de que esté insuficientemente lleno.</div>
      <div class="inciso-puntos">[2]</div>
    </div>

    <p>La empresa decide que la probabilidad de que un envase esté insuficientemente lleno debe reducirse a $0.02$. Para ello, disminuye la desviación típica a $\\sigma$ y mantiene la media sin cambios.</p>

    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; <strong>Halle</strong> $\\sigma$.</div>
      <div class="inciso-puntos">[4]</div>
    </div>

    <p>La empresa cambia a la nueva desviación típica, $\\sigma$, y mantiene la media sin cambios. Se elige un envase al azar para inspección. Pasa la inspección si su volumen de yogur está entre $250\\text{ ml}$ y $271\\text{ ml}$.</p>

    <div class="inciso">
      <div class="inciso-texto">(c) &nbsp; (i) &nbsp; <strong>Halle</strong> la probabilidad de que pase la inspección.</div>
      <div class="inciso-puntos"></div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) &nbsp; Dado que el envase <strong>no</strong> está insuficientemente lleno, <strong>halle</strong> la probabilidad de que pase la inspección.</div>
      <div class="inciso-puntos">[6]</div>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(d) &nbsp; Se elige al azar una muestra de $50$ envases. <strong>Halle</strong> la probabilidad de que $48$ o más de los envases pasen la inspección.</div>
      <div class="inciso-puntos">[4]</div>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $P(X &lt; 250) = 0.0477903 \\Rightarrow 0.0478$</span><span style="font-weight:700; white-space:nowrap;">A2</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $P(X &lt; 250) = 0.02 \\Rightarrow z = -2.05374$; $\\frac{250 - 260}{\\sigma} = -2.05374 \\Rightarrow \\sigma = 4.86914 \\Rightarrow 4.87\\text{ ml}$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 (M1) A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c)(i) $P(250 &lt; X &lt; 271) = 0.968062 \\Rightarrow 0.968$</span><span style="font-weight:700; white-space:nowrap;">A2</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c)(ii) Probabilidad condicional: $\\frac{P(250 &lt; X &lt; 271)}{P(X \\ge 250)} = \\frac{0.968062}{0.98} = 0.987818 \\Rightarrow 0.988$</span><span style="font-weight:700; white-space:nowrap;">R1 (A1) A1 A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(d) Distribución binomial $Y \\sim \\text{B}(50, 0.968062)$; $P(Y \\ge 48) = 1 - P(Y \\le 47) = 1 - 0.214106 = 0.785894 \\Rightarrow 0.786$</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) (M1) A1 [Total: 16]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
