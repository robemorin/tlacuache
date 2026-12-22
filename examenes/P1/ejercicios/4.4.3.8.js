import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.3. Probabilidad condicionada",
    titulo: "Probabilidad sin reposición y condicionada con tarjetas",
    tipo: 1,
    puntos: 6,
    traza: "2009MAYMSL01-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Las letras de la palabra PROBABILITY están escritas en $11$ tarjetas como se muestra a continuación.</p>
      <div class="tarjetas-row" aria-label="Tarjetas con las letras de PROBABILITY">
        <div class="tarjeta">P</div>
        <div class="tarjeta">R</div>
        <div class="tarjeta">O</div>
        <div class="tarjeta">B</div>
        <div class="tarjeta">A</div>
        <div class="tarjeta">B</div>
        <div class="tarjeta">I</div>
        <div class="tarjeta">L</div>
        <div class="tarjeta">I</div>
        <div class="tarjeta">T</div>
        <div class="tarjeta">Y</div>
      </div>
      <p>Se extraen dos tarjetas al azar sin reposición.<br>
      Sea $A$ el suceso de que la primera tarjeta extraída sea la letra A.<br>
      Sea $B$ el suceso de que la segunda tarjeta extraída sea la letra B.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $\\text{P}(A)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> $\\text{P}(B \\mid A)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> $\\text{P}(A \\cap B)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
