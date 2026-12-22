import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.4. Modelos exponenciales",
    seccion: "2.4.1. Funciones de crecimiento y decaimiento exponencial",
    titulo: "Decaimiento exponencial de concentración de fármaco",
    tipo: 1,
    puntos: 8,
    traza: "2011NOVMSL02-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> José toma un medicamento. Al cabo de $t$ minutos, la concentración de medicamento que queda en su torrente sanguíneo viene dada por $A(t) = 10(0.5)^{0.014t}$, donde $A$ se mide en miligramos por litro.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> $A(0)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la concentración de medicamento que queda en su torrente sanguíneo al cabo de $50$ minutos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) A las $13{:}00$, cuando no hay medicamento en el torrente sanguíneo de José, toma su primera dosis. Puede volver a tomar el medicamento cuando la concentración alcance $0.395$ miligramos por litro. ¿A qué hora podrá José volver a tomar su medicamento?</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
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
