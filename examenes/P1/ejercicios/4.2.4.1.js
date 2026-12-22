import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.4. Medidas de dispersión (rango, rango intercuartil, desviación estándar)",
    titulo: "Conversión lineal de temperatura, media y desviación típica",
    tipo: 1,
    puntos: 6,
    traza: "2024MAYAISL01-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La fórmula $F = 1.8C + 32$ se utiliza para convertir una temperatura en grados Celsius, $C$, a grados Fahrenheit, $F$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a)
          <div class="subapartado">(i) <strong>Halle</strong> una fórmula para convertir una temperatura en grados Fahrenheit a grados Celsius.</div>
          <div class="subapartado">(ii) <strong>Halle</strong> la temperatura en grados Celsius que se registra como $77$ grados Fahrenheit.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>Durante un año, se calculó que la temperatura media diaria en la Ciudad de México fue de $17$ grados Celsius con una desviación típica de $9$ grados Celsius.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) Para ese mismo año, <strong>halle</strong> en grados Fahrenheit:
          <div class="subapartado">(i) la temperatura media diaria en la Ciudad de México.</div>
          <div class="subapartado">(ii) la desviación típica de la temperatura diaria en la Ciudad de México.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(i) $C = \\dfrac{F - 32}{1.8} \\quad \\left(\\text{o } C = \\dfrac{5}{9}(F - 32)\\right)$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(ii) $C = \\dfrac{77 - 32}{1.8} = 25^\\circ\\text{C}$</span><span style="font-weight:700; white-space:nowrap;">A1 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b)(i) $\\bar{F} = 1.8(17) + 32 = 62.6^\\circ\\text{F}$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b)(ii) $\\sigma_F = 1.8 \\times 9 = 16.2^\\circ\\text{F}$</span><span style="font-weight:700; white-space:nowrap;">A1 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
