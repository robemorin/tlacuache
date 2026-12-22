import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Gráfica de función inversa e intersección de funciones",
    tipo: 1,
    puntos: 7,
    traza: "2023NOVAIHL01-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La gráfica de la función $f$ se muestra en el siguiente diagrama.</p>
    <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
      <tlacuache-ejes width="340" height="300" x-min="0" x-max="6" y-min="0" y-max="6" x-step="1" y-step="1" x-label="x" y-label="y" grid="major" aspect-ratio="equal">
        <tlacuache-plot points="0,0; 2,4; 5,5" color="black" stroke-width="2"></tlacuache-plot>
      </tlacuache-ejes>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> $f(2)$.</div>
      <div class="pts">[1]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(b) En los ejes anteriores, <strong>dibuje aproximadamente</strong> $y = f^{-1}(x)$.</div>
      <div class="pts">[2]</div>
    </div>
    <p>La función $g$ está definida como $g(x) = 3x - 1$.</p>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> una expresión para $g^{-1}(x)$.</div>
      <div class="pts">[2]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> un valor de $x$ donde $f^{-1}(x) = g^{-1}(x)$.</div>
      <div class="pts">[2]</div>
    </div>
    <div class="respuesta-box">
      <tlacuache-renglon n="9" color="gray" alto="28"></tlacuache-renglon>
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
