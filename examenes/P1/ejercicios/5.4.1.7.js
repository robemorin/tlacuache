import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.1. Antiderivadas de funciones de potencia",
    titulo: "Integración de polinomio y máximos/mínimos locales",
    tipo: 1,
    puntos: 14,
    traza: "2010MAYMSL01-TZ2-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">SECCIÓN B</div>
      <p class="seccion-nota"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en hojas de respuestas aparte. Empiece una página nueva para cada respuesta.</p>
      <p>Considere la función $f$, cuya derivada segunda es $f''(x) = 3x - 1$. La gráfica de $f$ tiene un punto mínimo en $\\text{A}(2,\\,4)$ y un punto máximo en $\\text{B}\\!\\left(-\\dfrac{4}{3},\\,\\dfrac{358}{27}\\right)$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Utilice</strong> la derivada segunda para <strong>justificar</strong> que $\\text{B}$ es un máximo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Sabiendo que $f'(x) = \\dfrac{3}{2}x^2 - x + p$, <strong>compruebe que</strong> $p = -4$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> $f(x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[7]</div>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $f''\\!\\left(-\\dfrac{4}{3}\\right) = 3\\!\\left(-\\dfrac{4}{3}\\right) - 1 = -5$. Como $f''\\!\\left(-\\dfrac{4}{3}\\right) < 0$, $\\text{B}$ es un máximo.</span><span style="font-weight:700; white-space:nowrap;">M1 A1 R1 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Igualando $f'(x) = 0$ en $x = 2$ (o $x = -\\dfrac{4}{3}$): $\\dfrac{3}{2}(2)^2 - 2 + p = 0 \\Rightarrow 6 - 2 + p = 0 \\Rightarrow p = -4$</span><span style="font-weight:700; white-space:nowrap;">(M1)(M1) A1 A1 AG [4]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) $f(x) = \\dfrac{1}{2}x^3 - \\dfrac{1}{2}x^2 - 4x + c$. Sustituyendo $(2,\\,4)$: $\\dfrac{1}{2}(8) - \\dfrac{1}{2}(4) - 4(2) + c = 4 \\Rightarrow 4 - 2 - 8 + c = 4 \\Rightarrow c = 10$. Así, $f(x) = \\dfrac{1}{2}x^3 - \\dfrac{1}{2}x^2 - 4x + 10$.</span><span style="font-weight:700; white-space:nowrap;">(M1) A1A1A1 (M1) A1 A1 [7]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
