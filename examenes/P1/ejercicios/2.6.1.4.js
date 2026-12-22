import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.6. Logaritmos",
    seccion: "2.6.1. Resolución de ecuaciones exponenciales simples",
    titulo: "Evaluación de logaritmos y ecuación logarítmica simple",
    tipo: 1,
    puntos: 6,
    traza: "2014MAYMSL01-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong></p>

      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Escriba</strong> el valor de</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="subinciso">
        <div>(i) $\\log_3 27$;</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="subinciso">
        <div>(ii) $\\log_8 \\dfrac{1}{8}$;</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="subinciso">
        <div>(iii) $\\log_{16} 4$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) A partir de lo anterior, <strong>resuelva</strong> $\\log_3 27 + \\log_8 \\dfrac{1}{8} - \\log_{16} 4 = \\log_4 x$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="respuesta-espacio">
        <tlacuache-renglon n="11" color="#cbd5e1" alto="24"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) (i) $\\log_3 27 = 3$; &nbsp; (ii) $\\log_8 \\dfrac{1}{8} = -1$; &nbsp; (iii) $\\log_{16} 4 = \\dfrac{1}{2}$</span><span style="font-weight:700; white-space:nowrap;">A1 A1 A1 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $3 + (-1) - \\dfrac{1}{2} = \\log_4 x \\implies \\dfrac{3}{2} = \\log_4 x \\implies x = 4^{3/2} = 8$</span><span style="font-weight:700; white-space:nowrap;">(A1) (A1) A1 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
