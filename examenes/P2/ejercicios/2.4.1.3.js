import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.4. Modelos exponenciales",
    seccion: "2.4.1. Funciones de crecimiento y decaimiento exponencial",
    titulo: "Crecimiento exponencial de dos colonias de bacterias",
    tipo: 1,
    puntos: 15,
    traza: "2014MAYMSL02-TZ2-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El número de bacterias presentes en dos colonias, A y B, empieza a aumentar al mismo tiempo.</p>
    <p>El número de bacterias en la colonia A al cabo de $t$ horas viene dado por la función $A(t) = 12\\text{e}^{0.4t}$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong> el número inicial de bacterias en la colonia A.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Halle</strong> el número de bacterias en la colonia A al cabo de cuatro horas.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(c) ¿Cuánto tiempo ha de transcurrir para que el número de bacterias en la colonia A llegue a $400$?</div>
      <div class="inciso-puntos">[3]</div>
    </div>

    <p>El número de bacterias en la colonia B al cabo de $t$ horas viene dado por la función $B(t) = 24\\text{e}^{kt}$.</p>

    <div class="inciso">
      <div class="inciso-texto">(d) Al cabo de cuatro horas, hay $60$ bacterias en la colonia B. <strong>Halle</strong> el valor de $k$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(e) El número de bacterias en la colonia A supera por primera vez al número de bacterias en la colonia B cuando han transcurrido $n$ horas, donde $n \\in \\mathbb{Z}$. <strong>Halle</strong> el valor de $n$.</div>
      <div class="inciso-puntos">[4]</div>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) Sustitución correcta: $12\\text{e}^{0.4(0)} \\implies 12$ bacterias</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Sustitución correcta: $12\\text{e}^{0.4(4)} = 59.4363\\dots \\implies 59$ bacterias (solo entero)</span><span style="font-weight:700; white-space:nowrap;">(A1)(A1) A1 N3 [3]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Ecuación correcta: $12\\text{e}^{0.4t} = 400$; intento válido de resolver</span><span style="font-weight:700; white-space:nowrap;">(A1)(M1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$t = 8.76639\\dots \\implies 8.77\\text{ horas}$</span><span style="font-weight:700; white-space:nowrap;">A1 N3 [3]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(d) $60 = 24\\text{e}^{4k} \\implies 4k = \\ln 2.5$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$k = \\dfrac{\\ln 2.5}{4}$ (exacto) o $k = 0.229$</span><span style="font-weight:700; white-space:nowrap;">A1 N3 [3]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(e) Plantear $12\\text{e}^{0.4n} = 24\\text{e}^{0.229n} \\implies n = 4.05521\\dots$ (o evaluar $A(4)&lt;B(4)$ y $A(5)&gt;B(5)$)</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1)(A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$n = 5$ (solo entero)</span><span style="font-weight:700; white-space:nowrap;">A1 N3 [4]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
