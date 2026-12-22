import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.1. Interés compuesto",
    titulo: "Cuenta de ahorros con depósitos mensuales e interés compuesto",
    tipo: 1,
    puntos: 5,
    traza: "2023MAYAISL01-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El 1 de enero de 2022, Mina depositó $\\$1000$ en una cuenta bancaria con una tasa de interés anual del $4\\%$, capitalizable mensualmente. Al final de enero, y al final de cada mes posterior, deposita $\\$100$ en la misma cuenta.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> la cantidad de dinero en su cuenta al comienzo de 2024. Dé su respuesta con dos cifras decimales.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> cuántos meses completos, contados desde el 1 de enero de 2022, tardará Mina en tener más de $\\$5000$ en su cuenta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="13" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) Aplicación financiera (GDC): $N = 24$, $I\\% = 4$, $PV = \\pm 1000$, $PMT = \\pm 100$, $P/Y = 12$, $C/Y = 12 \\Rightarrow FV = \\$3577.43$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1) A1 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Con $FV = \\mp 5000$: $N = 36.5 \\ (36.4689\\dots) \\Rightarrow 37\\text{ meses}$</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 [2]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
