import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.1. Antiderivadas de funciones de potencia",
    titulo: "Desplazamiento integrando función velocidad polinómica",
    tipo: 1,
    puntos: 8,
    traza: "2014MAYMSL02-TZ1-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Ramiro y Lautaro viajan desde Buenos Aires hacia El Moro.</p>
    <p>Ramiro viaja en un vehículo cuya velocidad en $\\text{m s}^{-1}$ viene dada por $V_R = 40 - t^2$, donde $t$ se mide en segundos.</p>
    <p>Lautaro viaja en un vehículo cuyo desplazamiento desde Buenos Aires en metros viene dado por $S_L = 2t^2 + 60$.</p>
    <p>Cuando $t = 0$, ambos vehículos se encuentran en el mismo punto.</p>
    <p><strong>Halle</strong> el desplazamiento de Ramiro desde Buenos Aires cuando $t = 10$.</p>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="14" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$S_L(0) = 60$</span><span style="font-weight:700; white-space:nowrap;">(A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Reconocer la necesidad de integrar $V_R$: $S_R(t) = \\int V_R\\,\\text{d}t$</span><span style="font-weight:700; white-space:nowrap;">(M1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Expresión correcta: $40t - \\frac{1}{3}t^3 + C$ (A1 por $40t$, A1 por $-\\frac{1}{3}t^3$)</span><span style="font-weight:700; white-space:nowrap;">A1A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Igualar desplazamientos en $t = 0$: $S_R(0) = S_L(0) \\implies C = 60$</span><span style="font-weight:700; white-space:nowrap;">(R1) A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Intento de hallar $S_R(10) = 40(10) - \\frac{1}{3}(10)^3 + 60 = 126.666\\dots$</span><span style="font-weight:700; white-space:nowrap;">(M1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$126\\frac{2}{3}\\text{ m}$ (exacto) o $127\\text{ m}$</span><span style="font-weight:700; white-space:nowrap;">A1 N5 [8]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
