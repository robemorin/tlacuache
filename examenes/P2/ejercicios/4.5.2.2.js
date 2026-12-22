import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.2. Distribución Binomial",
    titulo: "Distribución binomial y ganancia esperada en sobreventa",
    tipo: 1,
    puntos: 15,
    traza: "2022MAYAISL02-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El avión para un vuelo en particular tiene $72$ asientos. Los registros de la aerolínea muestran que, históricamente, para este vuelo solo el $90\\%$ de las personas que compran un boleto llegan para abordar el vuelo. Suponen que esta tendencia continuará y deciden vender boletos adicionales con la esperanza de que no lleguen más de $72$ pasajeros.</p>
      <p>Se supone que el número de pasajeros que llegan para abordar este vuelo sigue una distribución binomial con una probabilidad de $0.9$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) La aerolínea vende $74$ boletos para este vuelo. <strong>Halle</strong> la probabilidad de que lleguen más de $72$ pasajeros para abordar el vuelo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) (i) <strong>Escriba</strong> el número esperado de pasajeros que llegarán para abordar el vuelo si se venden $72$ boletos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span style="visibility:hidden;">(b) </span>(ii) <strong>Halle</strong> el número máximo de boletos que se podrían vender si el número esperado de pasajeros que llegan para abordar el vuelo debe ser menor o igual que $72$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Cada pasajero paga $\\$150$ por un boleto. Si llegan demasiados pasajeros, la aerolínea otorgará $\\$300$ en compensación a cada pasajero que no pueda abordar.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong>, redondeando al entero más cercano, el aumento o disminución esperado en el dinero ganado por la aerolínea si deciden vender $74$ boletos en lugar de $72$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[8]</div>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            Consultar markscheme oficial.
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
