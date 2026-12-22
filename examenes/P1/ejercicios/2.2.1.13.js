import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.2. Modelos lineales",
    seccion: "2.2.1. Ecuaciones de la recta",
    titulo: "Rectas paralela y perpendicular y composición",
    tipo: 1,
    puntos: 7,
    traza: "2022NOVAASL01-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">SECCIÓN A</div>
    <p class="seccion-instruccion"><strong>${i}.</strong> 
      Conteste <strong>todas</strong> las preguntas. Escriba sus respuestas en las casillas provistas a tal efecto. De ser necesario, se puede continuar desarrollando la respuesta en el espacio que queda debajo de las líneas.
    </p>

    <div class="puntuacion-max">[Puntuación máxima: 7]</div>
    </div>

    <p>Sea $f(x) = -2x + 3$, para $x \\in \\mathbb{R}$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span>El gráfico de una función lineal $g$ es paralelo al gráfico de $f$ y pasa por el origen. <strong>Halle</strong> una expresión para $g(x)$.</div>
      <div class="puntos">[2]</div>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span>El gráfico de una función lineal $h$ es perpendicular al gráfico de $f$ y pasa por el punto $(-1, 2)$. <strong>Halle</strong> una expresión para $h(x)$.</div>
      <div class="puntos">[3]</div>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span><strong>Halle</strong> $(g \\circ h)(0)$.</div>
      <div class="puntos">[2]</div>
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
