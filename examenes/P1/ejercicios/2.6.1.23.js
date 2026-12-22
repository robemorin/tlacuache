import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.6. Logaritmos",
    seccion: "2.6.1. Resolución de ecuaciones exponenciales simples",
    titulo: "Propiedades y simplificación de logaritmos en base 2",
    tipo: 1,
    puntos: 7,
    traza: "2013MAYMSL01-TZ1-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> <strong>Halle</strong> el valor de</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) $\\log_2 40 - \\log_2 5$;</div>
        <span class="puntaje">[3]</span>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) $8^{\\log_2 5}$.</div>
        <span class="puntaje">[4]</span>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="14" style="width:100%; display:block;"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $\\log_2 40 - \\log_2 5 = \\log_2\\left(\\dfrac{40}{5}\\right) = \\log_2 8 = 3$</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) A1 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $8^{\\log_2 5} = (2^3)^{\\log_2 5} = 2^{3\\log_2 5} = 2^{\\log_2 5^3} = 2^{\\log_2 125} = 125$</span><span style="font-weight:700; white-space:nowrap;">(M1) (M1) (A1) A1 [4]</span></div>
      </div>

      <div class="ms-seccion">SECCIÓN B
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
