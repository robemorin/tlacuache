import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Probabilidad total e independencia al extraer bolas de cajas",
    tipo: 1,
    puntos: 5,
    traza: "2021NOVAASL01-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 5]</span>
      </div>

      <p><strong>${i}.</strong> 
        La caja 1 contiene 5 bolas rojas y 2 bolas blancas.<br>
        La caja 2 contiene 4 bolas rojas y 3 bolas blancas.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(a)</span>Se escoge una caja al azar y se extrae una bola. <strong>Halle</strong> la probabilidad de que la bola sea roja.
        </div>
        <span class="puntos">[3]</span>
      </div>

      <p>Sea $A$ el suceso “se escoge la caja 1” y sea $R$ el suceso “se extrae una bola roja”.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(b)</span><strong>Determine</strong> si los sucesos $A$ y $R$ son independientes.
        </div>
        <span class="puntos">[2]</span>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="13" color="gray" alto="28"></tlacuache-renglon>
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
