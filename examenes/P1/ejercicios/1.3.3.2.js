import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.3. Anualidades y amortizaciones de préstamos",
    titulo: "Interés compuesto y saldo de anualidad (Inversión de Maan)",
    tipo: 1,
    puntos: 6,
    traza: "2024MAYAISL01-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Maan depositó $\\$100\\,000$ en una cuenta de ahorros con una tasa de interés anual nominal del $I\\%$ <strong>compuesta mensualmente</strong>. Al final del octavo año, la cantidad en la cuenta había aumentado a $\\$150\\,000$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el valor de $I$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>Maan retira los $\\$150\\,000$ y los deposita en una anualidad, que devenga una tasa de interés anual nominal del $6.1\\%$ <strong>compuesta mensualmente</strong>. Al final de cada mes, Maan recibirá un pago de $\\$1000$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la cantidad de dinero que queda en la anualidad al final de $10$ años. Exprese su respuesta redondeada al dólar más cercano.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $150\\,000 = 100\\,000\\left(1 + \\dfrac{I}{1200}\\right)^{96}$ (o TVM: $N = 96$, $PV = -100\\,000$, $PMT = 0$, $FV = 150\\,000$, $P/Y = 12$, $C/Y = 12$)</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1)</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$I = 5.08 \\quad (5.07903\\dots)$</span><span style="font-weight:700; white-space:nowrap;">A1 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) TVM: $N = 120$, $I\\% = 6.1$, $PV = -150\\,000$, $PMT = 1000$, $P/Y = 12$, $C/Y = 12$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1)</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$FV = 110\\,866.706\\dots \\Rightarrow \\$110\\,867$</span><span style="font-weight:700; white-space:nowrap;">A1 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
